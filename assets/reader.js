(() => {
  const bar = document.querySelector(".article-rail");
  if (!bar) return;
  const drawer = bar.querySelector(".rail-details"),
    compact = matchMedia("(max-width:880px)");
  const sync = () => {
    drawer.open = !compact.matches;
  };
  sync();
  compact.addEventListener("change", sync);
  const links = [...bar.querySelectorAll(".article-toc a")]
    .map((a) => [a, document.getElementById(a.hash.slice(1))])
    .filter(([, target]) => target);
  const close = () => {
    if (compact.matches) drawer.open = false;
  };
  bar.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("click", (event) => {
    if (!bar.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.open && compact.matches) {
      close();
      drawer.querySelector("summary").focus();
    }
  });
  const toc = bar.querySelector(".article-toc");
  let last, queued;
  function update() {
    queued = false;
    const edge = compact.matches ? 110 : 96;
    let active = links[0]?.[0];
    for (const [a, section] of links) {
      if (section.getBoundingClientRect().top > edge) break;
      active = a;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
      active = links.at(-1)?.[0];
    if (!active || active === last) return;
    last?.removeAttribute("aria-current");
    active.setAttribute("aria-current", "location");
    last = active;
    if (!compact.matches && !bar.matches(":hover,:focus-within")) {
      const box = active.getBoundingClientRect(),
        rail = toc.getBoundingClientRect();
      if (box.bottom > rail.bottom - 12 || box.top < rail.top + 10)
        toc.scrollTop += box.top - rail.top - rail.height * 0.44;
      if (scrollY < 100) toc.scrollTop = 0;
    }
  }
  function schedule() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("hashchange", schedule);
  update();
  const sheets = document.querySelectorAll(".folio[style]");
  document.documentElement.classList.add("reader-started");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          if (isIntersecting) {
            target.classList.add("ready");
            observer.unobserve(target);
          }
      },
      { rootMargin: "1400px 0px" },
    );
    for (const page of sheets) observer.observe(page);
  } else for (const page of sheets) page.classList.add("ready");
  for (const plate of document.querySelectorAll(".print-strip")) {
    const original = parseFloat(plate.firstElementChild.style.width);
    plate.style.setProperty("--zoom", original * 1.35 + "em");
    plate.tabIndex = 0;
    plate.setAttribute("role", "button");
    plate.setAttribute(
      "aria-label",
      "Enlarge typeset detail on page " + plate.parentElement.id.slice(5),
    );
    plate.setAttribute("aria-expanded", "false");
    const toggle = () => {
      const big = plate.classList.toggle("expanded");
      if (!big) plate.scrollLeft = 0;
      plate.setAttribute("aria-expanded", String(big));
    };
    plate.onclick = toggle;
    plate.onkeydown = (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        toggle();
      }
    };
  }
})();
