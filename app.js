(() => {
  "use strict";

  const STORAGE_KEY = "fintrack.transactions.v1";
  const CATEGORIES = {
    income: ["Salario", "Freelance", "Inversiones", "Ventas", "Otros ingresos"],
    expense: ["Vivienda", "Alimentación", "Transporte", "Servicios", "Salud", "Educación", "Entretenimiento", "Compras", "Ahorro", "Otros gastos"]
  };
  const PALETTE = ["#8b7cff", "#39d6a0", "#63a8ff", "#ffb86b", "#ff7185", "#4ecdc4", "#c792ea", "#f4d35e", "#7bdff2", "#f7aef8"];
  const $ = (id) => document.getElementById(id);
  const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 });
  const dateFormat = new Intl.DateTimeFormat("es-MX", { day: "2-digit", month: "short", year: "numeric" });
  let transactions = loadTransactions();
  let cashflowChart = null;
  let categoryChart = null;
  let toastTimer = null;

  function loadTransactions() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => item && typeof item.id === "string" &&
        ["income", "expense"].includes(item.type) && typeof item.description === "string" &&
        Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
        typeof item.category === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date));
    } catch (error) {
      console.warn("No fue posible leer los movimientos guardados.", error);
      return [];
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
      return true;
    } catch (error) {
      console.error("No fue posible guardar los movimientos.", error);
      showToast("No se pudieron guardar los datos. Revisa el almacenamiento del navegador.");
      return false;
    }
  }

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function totals() {
    return transactions.reduce((sum, item) => {
      sum[item.type] += Number(item.amount);
      return sum;
    }, { income: 0, expense: 0 });
  }

  function renderSummary() {
    const sum = totals();
    $("balanceValue").textContent = money.format(sum.income - sum.expense);
    $("incomeValue").textContent = money.format(sum.income);
    $("expenseValue").textContent = money.format(sum.expense);
    $("countValue").textContent = String(transactions.length);
  }

  function filteredTransactions() {
    const query = $("searchInput").value.trim().toLocaleLowerCase("es-MX");
    const type = $("typeFilter").value;
    return [...transactions]
      .filter((item) => type === "all" || item.type === type)
      .filter((item) => !query || [item.description, item.category, item.date].some((value) => value.toLocaleLowerCase("es-MX").includes(query)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }

  function renderTransactions() {
    const rows = filteredTransactions();
    const body = $("transactionBody");
    $("resultsLabel").textContent = `${rows.length} ${rows.length === 1 ? "movimiento" : "movimientos"}`;
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="6" class="empty-row">No hay movimientos que coincidan con tu búsqueda.</td></tr>';
      return;
    }
    body.innerHTML = rows.map((item) => {
      const isIncome = item.type === "income";
      const date = new Date(item.date + "T12:00:00");
      return `<tr>
        <td><div class="description-cell"><span class="transaction-symbol">${isIncome ? "↗" : "↘"}</span>${escapeHtml(item.description)}</div></td>
        <td>${escapeHtml(item.category)}</td>
        <td>${dateFormat.format(date)}</td>
        <td><span class="type-badge ${isIncome ? "type-income" : "type-expense"}">${isIncome ? "Ingreso" : "Gasto"}</span></td>
        <td class="align-right ${isIncome ? "amount-income" : "amount-expense"}">${isIncome ? "+" : "−"}${money.format(Number(item.amount))}</td>
        <td class="align-right"><button class="delete-button" data-delete="${escapeHtml(item.id)}" aria-label="Eliminar ${escapeHtml(item.description)}" title="Eliminar movimiento">×</button></td>
      </tr>`;
    }).join("");
  }

  function renderYearOptions() {
    const years = new Set([new Date().getFullYear(), ...transactions.map((item) => Number(item.date.slice(0, 4)))]);
    const select = $("chartYear");
    const previous = select.value;
    select.innerHTML = [...years].sort((a, b) => b - a).map((year) => `<option value="${year}">${year}</option>`).join("");
    if (years.has(Number(previous))) select.value = previous;
  }

  function renderCharts() {
    const hasChart = typeof window.Chart !== "undefined";
    if (!hasChart) {
      $("chartEmpty").textContent = "No se pudo cargar Chart.js. Revisa tu conexión a internet.";
      $("chartEmpty").hidden = false;
      $("categoryEmpty").textContent = "No se pudo cargar la gráfica.";
      $("categoryEmpty").hidden = false;
      return;
    }
    const year = Number($("chartYear").value || new Date().getFullYear());
    const monthlyIncome = Array(12).fill(0);
    const monthlyExpense = Array(12).fill(0);
    transactions.forEach((item) => {
      const [itemYear, itemMonth] = item.date.split("-").map(Number);
      if (itemYear === year) (item.type === "income" ? monthlyIncome : monthlyExpense)[itemMonth - 1] += Number(item.amount);
    });
    const hasYearData = monthlyIncome.some(Boolean) || monthlyExpense.some(Boolean);
    $("chartEmpty").hidden = hasYearData;
    const chartConfig = {
      type: "bar",
      data: { labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"], datasets: [
        { label: "Ingresos", data: monthlyIncome, backgroundColor: "#39d6a0", borderRadius: 5, maxBarThickness: 18 },
        { label: "Gastos", data: monthlyExpense, backgroundColor: "#ff7185", borderRadius: 5, maxBarThickness: 18 }
      ]},
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${money.format(context.raw)}` } } },
        scales: { x: { grid: { display: false }, ticks: { color: "#8795af", font: { size: 9 } }, border: { display: false } },
          y: { beginAtZero: true, grid: { color: "#27334a" }, ticks: { color: "#8795af", font: { size: 9 }, callback: (value) => new Intl.NumberFormat("es-MX", { notation: "compact" }).format(value) }, border: { display: false } } } }
    };
    if (cashflowChart) { cashflowChart.data = chartConfig.data; cashflowChart.options = chartConfig.options; cashflowChart.update(); }
    else cashflowChart = new Chart($("cashflowChart"), chartConfig);

    const categoryTotals = {};
    transactions.filter((item) => item.type === "expense").forEach((item) => {
      categoryTotals[item.category] = (categoryTotals[item.category] || 0) + Number(item.amount);
    });
    const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    $("categoryEmpty").hidden = entries.length > 0;
    $("categoryLegend").innerHTML = entries.slice(0, 8).map(([name], index) =>
      `<div class="category-item"><i class="category-swatch" style="background:${PALETTE[index % PALETTE.length]}"></i><span>${escapeHtml(name)}</span></div>`).join("");
    const donutData = { labels: entries.map(([name]) => name), datasets: [{ data: entries.map(([, amount]) => amount), backgroundColor: entries.map((_, index) => PALETTE[index % PALETTE.length]), borderColor: "#121a2d", borderWidth: 4, hoverOffset: 5 }] };
    if (categoryChart) { categoryChart.data = donutData; categoryChart.update(); }
    else categoryChart = new Chart($("categoryChart"), { type: "doughnut", data: donutData, options: { responsive: true, maintainAspectRatio: false, cutout: "70%", plugins: { legend: { display: false }, tooltip: { callbacks: { label: (context) => `${context.label}: ${money.format(context.raw)}` } } } } });
  }

  function render() {
    renderSummary();
    renderTransactions();
    renderYearOptions();
    renderCharts();
  }

  function populateCategories(type) {
    $("category").innerHTML = CATEGORIES[type].map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
  }

  function openModal() {
    $("formError").textContent = "";
    $("transactionForm").reset();
    $("date").value = localDateString();
    populateCategories("income");
    $("transactionModal").hidden = false;
    $("description").focus();
  }

  function closeModal() {
    $("transactionModal").hidden = true;
  }

  function exportCsv() {
    if (!transactions.length) { showToast("No hay movimientos para exportar."); return; }
    const header = ["Descripción", "Tipo", "Categoría", "Fecha", "Importe (MXN)"];
    const rows = transactions.map((item) => [item.description, item.type === "income" ? "Ingreso" : "Gasto", item.category, item.date, Number(item.amount).toFixed(2)]);
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `fintrack-movimientos-${localDateString()}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Archivo CSV exportado.");
  }

  $("todayLabel").textContent = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());
  $("addTopButton").addEventListener("click", openModal);
  $("closeModal").addEventListener("click", closeModal);
  $("cancelModal").addEventListener("click", closeModal);
  $("transactionModal").addEventListener("click", (event) => { if (event.target === $("transactionModal")) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !$("transactionModal").hidden) closeModal(); });
  document.querySelectorAll('input[name="type"]').forEach((input) => input.addEventListener("change", (event) => populateCategories(event.target.value)));
  $("transactionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const description = String(form.get("description") || "").trim();
    const amount = Number(form.get("amount"));
    const type = String(form.get("type"));
    const category = String(form.get("category"));
    const date = String(form.get("date"));
    if (!description || description.length > 80) { $("formError").textContent = "Escribe una descripción de hasta 80 caracteres."; return; }
    if (!Number.isFinite(amount) || amount <= 0 || amount > 999999999) { $("formError").textContent = "Captura un importe válido mayor que cero."; return; }
    if (!CATEGORIES[type]?.includes(category)) { $("formError").textContent = "Selecciona una categoría válida."; return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date + "T12:00:00").getTime())) { $("formError").textContent = "Selecciona una fecha válida."; return; }
    const record = { id: (window.crypto?.randomUUID?.() || `tx-${Date.now()}-${Math.random().toString(16).slice(2)}`), description, amount: Number(amount.toFixed(2)), type, category, date };
    transactions.push(record);
    if (!persist()) { transactions.pop(); return; }
    closeModal();
    render();
    showToast("Movimiento guardado correctamente.");
  });
  $("transactionBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    const item = transactions.find((entry) => entry.id === button.dataset.delete);
    if (!item || !window.confirm(`¿Eliminar el movimiento "${item.description}"?`)) return;
    transactions = transactions.filter((entry) => entry.id !== item.id);
    if (persist()) { render(); showToast("Movimiento eliminado."); }
  });
  $("searchInput").addEventListener("input", renderTransactions);
  $("typeFilter").addEventListener("change", renderTransactions);
  $("chartYear").addEventListener("change", renderCharts);
  $("exportButton").addEventListener("click", exportCsv);
  $("clearAllButton").addEventListener("click", () => {
    if (!transactions.length) { showToast("No hay movimientos que eliminar."); return; }
    if (!window.confirm("Esta acción eliminará todos los movimientos guardados en este navegador. ¿Deseas continuar?")) return;
    const previous = transactions;
    transactions = [];
    if (persist()) { render(); showToast("Historial eliminado."); } else transactions = previous;
  });
  $("menuToggle").addEventListener("click", () => $("sidebar").classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => $("sidebar").classList.remove("open")));

  render();
})();