const rocket = document.getElementById("rocket");

const startBtn = document.getElementById("start-btn");
const resetBtn= document.getElementById("reset-btn");

const envSelect = document.getElementById("envSelect");
const speedDisplay = document.getElementById("speedDisplay");
const fuelDisplay = document.getElementById("fuelDisplay");

const rocketInput = document.getElementById("RocketMass");
const fuelInput = document.getElementById("FuelMass");
const speedInput = document.getElementById("exhaustSpeed")
const scale = 0.2;

const burnRate = 30;
let RocketMass = 100;
let FuelMass = 150;
let exhaustSpeed = 400;

let posX = 0;
let speed = 0;
let LastTime = null;
let animationId = null;

envSelect.addEventListener("change", () => {
    if (envSelect.value === "space") {
        document.body.style.backgroundColor = "#100f21";
    } else {
        document.body.style.backgroundColor = "#1e3c58";
    }
});

function animate(curTime) {
    if (!LastTime) LastTime = curTime;
    const dt = (curTime - LastTime) / 1000;
    LastTime = curTime;

    let TotalMass = RocketMass + FuelMass;

    if (FuelMass > 0) {
        let dm = burnRate * dt;
        if (dm > FuelMass) dm = FuelMass;

        let dv = (dm * exhaustSpeed) / TotalMass;
        speed += dv;
        FuelMass -= dm;
    }
    if (envSelect.value === "earth") {
        const airDrag = 1.2;
        speed -= speed * airDrag * dt;
    }
    posX += speed * dt;
    rocket.style.transform = `translateX(${posX * scale}px)`;
    speedDisplay.textContent = speed.toFixed(1);
    fuelDisplay.textContent = FuelMass.toFixed(1);

    animationId = requestAnimationFrame(animate);
}


resetBtn.addEventListener("click", () => {
    cancelAnimationFrame(animationId);
    posX = 0;
    speed = 0;
    LastTime = null;
    rocket.style.transform = "translateX(0px)";
    speedDisplay.textContent = "0.0";
    fuelDisplay.textContent = fuelInput.value;
});


function startSimulation(){
    cancelAnimationFrame(animationId);
    RocketMass = Number(rocketInput.value);
    FuelMass = Number(fuelInput.value);
    exhaustSpeed = Number(speedInput.value);
    posX = 0, speed = 0, LastTime = null;
    rocket.style.transform = "translateX(0px)";
    animationId = requestAnimationFrame(animate);
}
startBtn.addEventListener("click", startSimulation);