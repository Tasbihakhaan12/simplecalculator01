const d = document.getElementById("result");
for (const b of document.querySelectorAll(".buttons button"))
  b.onclick = () => {
    const v = b.dataset.value;
    if (v === "C") return (d.value = "");
    if (v === "⌫") return (d.value = d.value.slice(0, -1));
    if (v === "=") return (d.value = eval(d.value || 0));
    d.value += v;
  };