// A Copy button on every box with code or commands.
document.addEventListener("DOMContentLoaded", () => {
  if (!navigator.clipboard) return;                       // only on https or localhost
  for (const box of document.querySelectorAll("div.highlight")) {
    const pre = box.querySelector("pre");
    if (!pre) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.setAttribute("aria-live", "polite");
    let timer;
    button.addEventListener("click", async () => {
      let said = "Copied";
      try { await navigator.clipboard.writeText(pre.textContent.replace(/\n+$/, "")); }
      catch { said = "Not copied"; }
      button.textContent = said;
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = "Copy"; }, 1500);
    });
    box.append(button);
  }
});
