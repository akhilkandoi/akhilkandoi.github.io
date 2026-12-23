const cp = document.getElementById("cp"); cp.onclick = async () => { try { await navigator.clipboard.writeText("akhilkandoi1@gmail.com"); cp.textContent = "Email copied" } catch (e) { cp.textContent = "Select and copy the email" } };
        const tm = document.getElementById("tm"), root = document.documentElement;
        function mode(m) { root.dataset.mode = m; tm.textContent = m === "light" ? "Dark" : "Light" }
        try { mode(localStorage.getItem("mode") || "dark") } catch (e) { mode("dark") }
        tm.onclick = () => { const m = root.dataset.mode === "light" ? "dark" : "light"; mode(m); try { localStorage.setItem("mode", m) } catch (e) { } };

document.querySelectorAll("[data-md]").forEach(async box => {
  try {
    const res = await fetch(box.dataset.md);
    if (!res.ok) throw new Error(res.status);
    const [, front, body] = (await res.text()).match(/^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/);
    const d = jsyaml.load(front);
    const [main, notes] = body.split("#### Build notes");
    const title = d.github ? `<a href="${d.github}" target="_blank" rel="noopener">${d.title} ↗</a>` : d.title;
    box.innerHTML = `${box.querySelector(".num").outerHTML}<h3>${title}</h3>${marked.parse(main)}<p class="res">${d.result}</p>
      <p class="tags">${d.tech.map(t => `<span>${t}</span>`).join("")}</p>
      ${notes ? `<details><summary>Build notes</summary>${marked.parse(notes)}</details>` : ""}`;
  } catch (e) {
    box.append("Could not load this project.");
  }
});
