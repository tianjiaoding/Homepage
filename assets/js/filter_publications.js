// Filter the papers on the home page by the `tags` field of each bib entry.
// Buttons live in _layouts/about.liquid, tags are written out by _layouts/bib.liquid.
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".publication-filter-btn");

  const filterPublications = (activeButton) => {
    const filter = activeButton.dataset.filter;
    buttons.forEach((button) => button.classList.toggle("active", button === activeButton));

    document.querySelectorAll(".publications li .row").forEach((publication) => {
      const tagged = publication.querySelector("[tags]");
      if (!tagged) return;
      const visible = filter === "all" || tagged.getAttribute("tags").split(";").includes(filter);
      publication.style.display = visible ? "" : "none";
    });
  };

  buttons.forEach((button) => button.addEventListener("click", () => filterPublications(button)));
});
