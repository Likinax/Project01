const square = document.getElementById("square")
let posX = 0;
let speed = 4;

function animate (){
    posX += speed
    if (posX + 50 > window.innerHeight || posX < 0){
        speed = -speed;
    }
    square.style.transform = 'translateX(${posX}px)';
    requestAnimationFrame(animate);
}
animate();