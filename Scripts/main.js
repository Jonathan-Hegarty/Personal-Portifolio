document.querySelectorAll(".atom-orbit").forEach((orbit) => {
  const electrons = [...orbit.querySelectorAll(":scope > .electron")];

  if (!electrons.length) return;

  const mainLayer = document.createElement("div");
  mainLayer.className = "electron-layer";
  electrons.forEach((electron) => mainLayer.appendChild(electron));
  orbit.appendChild(mainLayer);
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".hero-art.is-spinning").forEach((art) => {
    const electrons = [...art.querySelectorAll(".electron-layer > .electron")];
    let lastSpawn = 0;

    const spawnAfterimage = (electron, artBounds) => {
      const bounds = electron.getBoundingClientRect();
      const afterimage = document.createElement("span");
      afterimage.className = "electron-afterimage";
      afterimage.setAttribute("aria-hidden", "true");
      afterimage.style.left = `${bounds.left + bounds.width / 2 - artBounds.left}px`;
      afterimage.style.top = `${bounds.top + bounds.height / 2 - artBounds.top}px`;
      afterimage.style.width = `${bounds.width}px`;
      afterimage.style.height = `${bounds.height}px`;
      afterimage.addEventListener("animationend", () => afterimage.remove(), { once: true });
      art.appendChild(afterimage);
    };

    const animate = (timestamp) => {
      if (timestamp - lastSpawn >= 55) {
        const artBounds = art.getBoundingClientRect();
        electrons.forEach((electron) => spawnAfterimage(electron, artBounds));
        lastSpawn = timestamp;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  });
}
