(() => {
  const mq = window.matchMedia("(max-width: 767px)");
  const floatEl = document.querySelector(".cta-float");
  const floatLink = floatEl?.querySelector(".cta");
  const fv = document.querySelector(".fv");
  const finalCta = document.querySelector(".cta-band--final");

  if (!floatEl || !floatLink || !fv || !finalCta) return;

  let pastFv = false;
  let reachedFinal = false;

  const apply = () => {
    const visible = mq.matches && pastFv && !reachedFinal;
    floatEl.hidden = !visible;
    floatLink.tabIndex = visible ? 0 : -1;
    document.body.classList.toggle("has-cta-float", visible);
  };

  const fvObserver = new IntersectionObserver(
    ([entry]) => {
      pastFv = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      apply();
    },
    { threshold: 0 }
  );

  const finalObserver = new IntersectionObserver(
    ([entry]) => {
      reachedFinal = entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight;
      apply();
    },
    { threshold: 0, rootMargin: "0px 0px 0px 0px" }
  );

  const syncFromLayout = () => {
    const fvRect = fv.getBoundingClientRect();
    const finalRect = finalCta.getBoundingClientRect();
    pastFv = fvRect.bottom <= 0;
    reachedFinal = finalRect.top < window.innerHeight;
    apply();
  };

  fvObserver.observe(fv);
  finalObserver.observe(finalCta);
  syncFromLayout();

  mq.addEventListener("change", syncFromLayout);
  window.addEventListener("resize", syncFromLayout);
})();
