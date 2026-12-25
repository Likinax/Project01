const rocket = document.getElementById("rocket");
const target = document.getElementById("target");

const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");

const envSelect = document.getElementById("envSelect");
const rocketInput = document.getElementById("RocketMass");
const fuelInput = document.getElementById("FuelMass");
const speedInput = document.getElementById("exhaustSpeed");
const targetInput = document.getElementById("targetMass");

const speedDisplay = document.getElementById("speedDisplay");
const fuelDisplay = document.getElementById("fuelDisplay");

const scale = 0.2;
const burnRate = 30;
const airDrag = 1.2;

let RocketMass = 100;
let FuelMass = 150;
let exhaustSpeed = 400;
let TargetMass = 150;

let posX1 = 0;
let speed1 = 0;

let posX2 = 0;
let speed2 = 0;
let LastTime = null;
let animationId = null;

const rocketStartPx = 200; // left: 200px у #rocket
const rocketWidthPx = 60;  // width: 60px у #rocket
const targetStartPx = 550; // left: 550px у #target

envSelect.addEventListener("change", () => {
    document.body.style.backgroundColor = envSelect.value === "space" ? "#100f21" : "#1e3c58";
});

function checkCollision(m1) {
    const rocketRightEdge = rocketStartPx + (posX1 * scale) + rocketWidthPx;
    const targetLeftEdge = targetStartPx + (posX2 * scale);

    if (rocketRightEdge >= targetLeftEdge && speed1 > speed2) {
        const m2 = TargetMass;
        const newSpeed1 = ((m1 - m2) * speed1 + 2 * m2 * speed2) / (m1 + m2);
        const newSpeed2 = ((m2 - m1) * speed2 + 2 * m1 * speed1) / (m1 + m2);

        speed1 = newSpeed1;
        speed2 = newSpeed2;
    }
}

function animate(curTime) {
    if (!LastTime) LastTime = curTime;
    const dt = (curTime - LastTime) / 1000;
    LastTime = curTime;

    let TotalMass = RocketMass + FuelMass;

    if (FuelMass > 0) {
        let dm = burnRate * dt;
        if (dm > FuelMass) dm = FuelMass;

        let dv = (dm * exhaustSpeed) / TotalMass;
        speed1 += dv;
        FuelMass -= dm;
    }

    if (envSelect.value === "earth") {
        speed1 -= speed1 * airDrag * dt;
        speed2 -= speed2 * airDrag * dt;
    }

    checkCollision(TotalMass);

    posX1 += speed1 * dt;
    posX2 += speed2 * dt;

    rocket.style.transform = `translateX(${posX1 * scale}px)`;
    target.style.transform = `translateX(${posX2 * scale}px)`;

    speedDisplay.textContent = speed1.toFixed(1);
    fuelDisplay.textContent = FuelMass.toFixed(1);

    animationId = requestAnimationFrame(animate);
}

function startSimulation() {
    cancelAnimationFrame(animationId);
    RocketMass = Number(rocketInput.value);
    FuelMass = Number(fuelInput.value);
    exhaustSpeed = Number(speedInput.value);
    TargetMass = Number(targetInput.value);

    posX1 = 0; speed1 = 0;
    posX2 = 0; speed2 = 0;
    LastTime = null;

    rocket.style.transform = "translateX(0px)";
    target.style.transform = "translateX(0px)";

    animationId = requestAnimationFrame(animate);
}

function resetSimulation() {
    cancelAnimationFrame(animationId);
    posX1 = 0; speed1 = 0;
    posX2 = 0; speed2 = 0;
    LastTime = null;

    rocket.style.transform = "translateX(0px)";
    target.style.transform = "translateX(0px)";
    speedDisplay.textContent = "0.0";
    fuelDisplay.textContent = fuelInput.value;
}

startBtn.addEventListener("click", startSimulation);
resetBtn.addEventListener("click", resetSimulation);
