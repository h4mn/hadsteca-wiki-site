// Vector 2022 da Hadsteca — Appearance (text/width/color), hides, busca client-side.
(function () {
  var body = document.body;
  var store = JSON.parse(localStorage.getItem("v-prefs") || "{}");

  function apply() {
    ["textsize", "width", "color"].forEach(function (k) {
      var v = store[k];
      if (v) body.setAttribute("data-" + (k === "textsize" ? "textsize" : k), v);
    });
    ["v-textsize", "v-width", "v-color"].forEach(function (name) {
      var key = name.replace("v-", "");
      var el = document.querySelector('input[name="' + name + '"][value="' + (store[key] || (key === "textsize" ? "standard" : key === "width" ? "standard" : "auto")) + '"]');
      if (el) el.checked = true;
    });
  }
  ["v-textsize", "v-width", "v-color"].forEach(function (name) {
    document.querySelectorAll('input[name="' + name + '"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var key = name.replace("v-", "");
        store[key] = r.value; localStorage.setItem("v-prefs", JSON.stringify(store)); apply();
      });
    });
  });

  document.querySelectorAll(".v-hide").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById(b.dataset.hide).classList.toggle("escondido");
    });
  });
  var btnMenu = document.getElementById("btn-menu");
  if (btnMenu) btnMenu.addEventListener("click", function () {
    var c = document.getElementById("v-contents");
    if (c) c.classList.toggle("aberto");
  });

  // busca client-side sobre search-index.json (gerado no build)
  var input = document.getElementById("v-search-input");
  var box = document.getElementById("v-search-results");
  if (input && box) {
    var base = (document.querySelector(".v-logo") || { href: "/" }).href;
    var idx = null;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      if (!q) { box.hidden = true; return; }
      if (!idx) {
        fetch(base + "search-index.json").then(function (r) { return r.json(); }).then(function (j) {
          idx = j; input.dispatchEvent(new Event("input"));
        }).catch(function () { idx = []; });
        return;
      }
      box.innerHTML = "";
      idx.filter(function (p) { return p.t.toLowerCase().includes(q); }).slice(0, 8).forEach(function (p) {
        var a = document.createElement("a");
        a.href = base + p.u; a.textContent = p.t;
        box.appendChild(a);
      });
      box.hidden = box.children.length === 0;
    });
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target) && e.target !== input) box.hidden = true;
    });
  }

  apply();
})();
