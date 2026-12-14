(function () {
  "use strict";

  const MAX_ROWS = 50;
  const $ = (id) => document.getElementById(id);
  const rawInput = $("rawInput");
  const fileInput = $("fileInput");
  const processBtn = $("processBtn");
  const downloadBtn = $("downloadBtn");
  const copyBtn = $("copyBtn");
  const clearBtn = $("clearBtn");
  const body = $("resultBody");
  const emptyMsg = $("emptyMsg");
  const moreMsg = $("moreMsg");
  const breakdown = $("breakdown");

  const EMPTY = { rows: [], stats: { valid: 0, mobile: 0, landline: 0, duplicates: 0, invalid: 0 } };
  let current = EMPTY;

  function cell(text, className) {
    const td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
  }

  function typeCell(type) {
    const td = document.createElement("td");
    const tag = document.createElement("span");
    tag.className = "tag " + (type === "Celular" ? "tag-mobile" : "tag-landline");
    tag.textContent = type;
    td.appendChild(tag);
    return td;
  }

  function render() {
    const { rows, stats } = current;
    $("statTotal").textContent = stats.valid;
    $("statMobile").textContent = stats.mobile;
    $("statLandline").textContent = stats.landline;
    $("statRemoved").textContent = stats.duplicates + stats.invalid;
    breakdown.textContent = stats.duplicates + " duplicados • " + stats.invalid + " inválidos";

    body.textContent = "";
    rows.slice(0, MAX_ROWS).forEach((r, i) => {
      const tr = document.createElement("tr");
      tr.appendChild(cell(String(i + 1), "num"));
      tr.appendChild(cell(r.e164, "mono"));
      tr.appendChild(cell(r.ddd, "mono"));
      tr.appendChild(typeCell(r.type));
      tr.appendChild(cell(r.formatted, "mono"));
      body.appendChild(tr);
    });

    const hasRows = rows.length > 0;
    emptyMsg.hidden = hasRows;
    emptyMsg.textContent = rawInput.value.trim()
      ? "Nenhum número brasileiro válido encontrado."
      : "A prévia dos números higienizados aparecerá aqui...";
    moreMsg.hidden = rows.length <= MAX_ROWS;
    moreMsg.textContent = "… e mais " + (rows.length - MAX_ROWS) + " números (todos incluídos no CSV).";
    downloadBtn.disabled = !hasRows;
    copyBtn.disabled = !hasRows;
  }

  function processList() {
    current = PhoneCleaner.clean(rawInput.value);
    render();
  }

  function clearAll() {
    rawInput.value = "";
    current = EMPTY;
    render();
    rawInput.focus();
  }

  function download() {
    const csv = PhoneCleaner.toCsv(current.rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lista-telefonica-higienizada.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function copyCsv() {
    const csv = PhoneCleaner.toCsv(current.rows);
    try {
      await navigator.clipboard.writeText(csv);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = csv;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const label = copyBtn.textContent;
    copyBtn.textContent = "Copiado ✓";
    setTimeout(() => { copyBtn.textContent = label; }, 1500);
  }

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      rawInput.value = ev.target.result;
      processList();
    };
    reader.readAsText(file);
    fileInput.value = "";
  });

  processBtn.addEventListener("click", processList);
  downloadBtn.addEventListener("click", download);
  copyBtn.addEventListener("click", copyCsv);
  clearBtn.addEventListener("click", clearAll);
  render();
})();
