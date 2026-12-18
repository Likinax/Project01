
 const rocket = document.getElementById("rocket");
 let RocketMass = 100;
 let FuelMass = 150;
 const burnRate = 30;
 const exhaustSpeed = 400;
 const scale = 0.2;

let posX = 0;
let speed = 0;
let LastTime = null;


function animate (curTime){
    if (!LastTime) LastTime = curTime;
    const dt = (curTime - LastTime)/1000;
    LastTime = curTime;
    let TotalMass = RocketMass+FuelMass;
    if (FuelMass > 0){
        let dm = burnRate*dt;
        if (dm > FuelMass){
        dm = FuelMass;
        }
        let dv = (dm*exhaustSpeed)/TotalMass;
        speed += dv;
        FuelMass -= dm;
    }
    speed *= 0.98;
    posX += speed*dt;
    rocket.style.transform = `translateX(${posX*scale}px)`;
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);