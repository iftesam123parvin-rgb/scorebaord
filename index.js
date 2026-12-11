const scores = { home: 0, guest: 0 };

document.querySelectorAll("button[data-team][data-points]").forEach((button) => {
  button.addEventListener("click", () => {
    const { team, points } = button.dataset;
    scores[team] += Number(points);
    document.getElementById(`${team}-score`).textContent = scores[team];
  });
});

    