document.querySelectorAll(".lesson table").forEach(table => {
  const wrapper = document.createElement("div");
  wrapper.className = "table-wrap";
  table.before(wrapper);
  wrapper.append(table);
});
document.querySelectorAll("pre").forEach(pre => {
  const wrapper = document.createElement("div");
  wrapper.className = "code-frame";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "복사";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = "복사됨";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      button.textContent = "선택됨";
    }
  });
  pre.before(wrapper);
  wrapper.append(pre, button);
});
