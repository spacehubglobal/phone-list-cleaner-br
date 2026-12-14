(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const rawInput = $("rawInput");
  const fileInput = $("fileInput");
  const processBtn = $("processBtn");
  const downloadBtn = $("downloadBtn");
  const preview = $("preview");
  const breakdown = $("breakdown");

  let current = { rows: [], stats: null };

  function render() {
    const { rows, stats } = current;
    $("statTotal").textContent = stats.valid;
    $("statMobile").textContent = stats.mobile;
    $("statLandline").textContent = stats.landline;
    $("statRemoved").textContent = stats.duplicates + stats.invalid;
    breakdown.textContent =
      stats.duplicates + " duplicados • " + stats.invalid + " inválidos";

    if (rows.length > 0) {
      const lines = PhoneCleaner.toCsv(rows).split("\n");
      preview.textContent =
        lines.slice(0, 25).join("\n") +
        (lines.length > 25 ? "\n... (+" + (lines.length - 25) + " linhas)" : "");
      downloadBtn.disabled = false;
    } else {
      preview.textContent = "Nenhum número brasileiro válido encontrado.";
      downloadBtn.disabled = true;
    }
  }

  function processList() {
    current = PhoneCleaner.clean(rawInput.value);
    render();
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
})();
