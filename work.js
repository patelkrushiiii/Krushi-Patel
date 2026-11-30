const projectCards = {
  "dessert-edit": "dessert-card",
  "koliwada-map": "map-card",
  "wooden-chess-lamp": "lamp-card"
};

const backLink = document.querySelector(".back-link");
const projectId = location.hash.slice(1);
const cardId = projectCards[projectId];
if (cardId) {
  backLink.href = "index.html#" + cardId;

  const project = document.getElementById(projectId);
  window.addEventListener("pageshow", (event) => {
    const navigation = performance.getEntriesByType("navigation")[0];
    if (!event.persisted && navigation?.type !== "back_forward") {
      requestAnimationFrame(() => project.scrollIntoView());
    }
  });
}
