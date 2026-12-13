(function () {
  var KEY = "winged-thing-log-v1";
  var form = document.getElementById("logForm");
  var input = document.getElementById("entry");
  var list = document.getElementById("logList");

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function save(entries) {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
    } catch (e) { /* storage may be blocked; keep going */ }
  }

  function render() {
    var entries = load();
    list.innerHTML = "";
    entries.forEach(function (entry, i) {
      var li = document.createElement("li");
      var when = document.createElement("span");
      when.className = "when";
      when.textContent = entry.when;
      var text = document.createElement("span");
      text.textContent = entry.text;
      var del = document.createElement("button");
      del.type = "button";
      del.textContent = "erase";
      del.addEventListener("click", function () {
        var all = load();
        all.splice(i, 1);
        save(all);
        render();
      });
      li.appendChild(when);
      li.appendChild(text);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    var entries = load();
    entries.unshift({
      text: text.slice(0, 500),
      when: new Date().toLocaleString()
    });
    save(entries.slice(0, 50));
    input.value = "";
    render();
  });

  render();
})();
