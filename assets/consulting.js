// The map of one process: when it comes into view, the column with AI fills in row by row, then the team's total shows.
// It plays once and stays. Without JavaScript or with reduced motion the finished map shows.
document.querySelectorAll("[data-map]").forEach(map => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rows = [...map.querySelectorAll("tbody tr")], total = map.querySelector("tfoot td:last-child");
  map.classList.add("wait");
  total.style.visibility = "hidden";
  const see = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    see.disconnect();
    rows.forEach((r, i) => setTimeout(() => {
      r.classList.add("on");
      if (i === rows.length - 1) total.style.visibility = "";
    }, 500 + i * 420));
  }, { threshold: .5 });
  see.observe(map.querySelector("table"));
});
