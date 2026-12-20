const model = document.querySelector("#model");
const info = document.querySelector("#info");

// Debug
model.addEventListener("click", (udalost) => {
    const bod = model.positionAndNormalFromPoint(udalost.clientX, udalost.clientY);
    if (bod) {
        const p = bod.position;
        console.log(`data-position="${p.x.toFixed(2)}m ${p.y.toFixed(2)}m ${p.z.toFixed(2)}m"`);
    }
});

document.querySelectorAll(".label").forEach((label) => {
    label.addEventListener("click", () => {
        info.textContent = label.dataset.info;
        model.cameraTarget = label.dataset.position;
    })
});

document.querySelectorAll(".view").forEach((button) => {
    button.addEventListener("click", () => {
        model.cameraOrbit = button.dataset.orbit;
        model.cameraTarget = button.dataset.target;
    });
});

const autoRotate = document.querySelector("#auto-rotate");

autoRotate.addEventListener("click", () => {
    model.autoRotate = !model.autoRotate;
    autoRotate.textContent = model.autoRotate ? "Zastavit otáčení" : "Spustit otáčení";
});

const sources = document.querySelector("#sources");

document.querySelector("#sources-btn").addEventListener("click", () => sources.showModal());

sources.querySelector(".close").addEventListener("click", () => sources.close());

sources.addEventListener("click", (event) => {
    if (event.target === sources) sources.close();
});