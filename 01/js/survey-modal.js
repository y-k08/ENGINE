(() => {
  const dialog = document.querySelector(".survey");
  // <dialog> 非対応の古いブラウザでは、CTAは従来どおりリンク先へ直接遷移する
  if (!dialog || typeof dialog.showModal !== "function") return;

  const form = dialog.querySelector(".survey__form");
  const submit = dialog.querySelector(".survey__submit");
  const closeButton = dialog.querySelector(".survey__close");
  const triggers = document.querySelectorAll("a.cta, a.header__cta");
  const questions = ["age", "timing"];
  const root = document.documentElement;

  if (!form || !submit || !closeButton || triggers.length === 0) return;

  let destination = "";
  let destinationTarget = "";
  let opener = null;

  const isComplete = () =>
    questions.every((name) => form.querySelector(`input[name="${name}"]:checked`));

  const updateSubmit = () => {
    submit.disabled = !isComplete();
  };

  const open = (link) => {
    destination = link.href;
    destinationTarget = link.target;
    opener = link;
    form.reset();
    updateSubmit();
    root.classList.add("is-survey-open");
    dialog.showModal();
  };

  triggers.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      open(link);
    });
  });

  form.addEventListener("change", updateSubmit);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!isComplete() || !destination) return;

    const url = destination;
    const target = destinationTarget;
    dialog.close();

    if (target && target !== "_self") {
      window.open(url, target, "noopener");
    } else {
      window.location.href = url;
    }
  });

  closeButton.addEventListener("click", () => dialog.close());

  // パネルの外側（背景）をクリックしたら閉じる
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    root.classList.remove("is-survey-open");
    if (opener && document.contains(opener)) {
      opener.focus({ preventScroll: true });
    }
    opener = null;
  });
})();
