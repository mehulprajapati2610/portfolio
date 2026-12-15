(() => {
  const panel = document.getElementById("assistant-window");
  const toggle = document.getElementById("assistant-toggle");
  const close = document.getElementById("assistant-close");
  const messages = document.getElementById("assistant-messages");
  const menu = document.getElementById("assistant-menu");
  const back = document.getElementById("assistant-back");

  function setOpen(open) {
    panel.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? "Close" : "Open") + " Portfolio Guide");
    if (open) menu.querySelector("button")?.focus();
    else toggle.focus();
  }

  function addMessage(text, type, links = []) {
    const bubble = document.createElement("div");
    bubble.className = type + "-message";
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    bubble.append(paragraph);

    if (links.length) {
      const actions = document.createElement("div");
      actions.className = "assistant-actions";
      links.forEach(([label, href, download]) => {
        const link = document.createElement("a");
        link.textContent = label;
        link.href = href;
        if (download) link.download = "";
        else if (href.startsWith("https://")) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        actions.append(link);
      });
      bubble.append(actions);
    }

    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function addButton(label, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "prompt-btn";
    button.textContent = label;
    button.addEventListener("click", onClick);
    menu.append(button);
  }

  function showTopics(focus = false) {
    menu.replaceChildren();
    menu.setAttribute("aria-label", "Topics");
    back.hidden = true;
    TOPICS.forEach(([label, questions]) => {
      addButton(label, () => showQuestions(label, questions));
    });
    if (focus) menu.querySelector("button")?.focus();
  }

  function showQuestions(label, questions) {
    menu.replaceChildren();
    menu.setAttribute("aria-label", label + " questions");
    back.hidden = false;
    questions.forEach(([question, answer, links]) => {
      addButton(question, () => {
        addMessage(question, "user");
        addMessage(answer, "bot", links);
      });
    });
    menu.querySelector("button")?.focus();
  }

  toggle.addEventListener("click", () => setOpen(!panel.classList.contains("open")));
  close.addEventListener("click", () => setOpen(false));
  back.addEventListener("click", () => showTopics(true));
  document.getElementById("assistant").addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("open")) setOpen(false);
  });

  addMessage("Hi, I’m Mehul’s portfolio guide. Choose a topic to see what I’ve built, what I work with, or how to reach me.", "bot");
  showTopics();
})();
