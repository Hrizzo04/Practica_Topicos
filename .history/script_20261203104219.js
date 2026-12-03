document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const raceRows = document.querySelectorAll("#race-table tbody tr");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      raceRows.forEach((row) => {
        const isMatch = filter === "all" || row.dataset.status === filter;
        row.style.display = isMatch ? "" : "none";
      });
    });
  });
});