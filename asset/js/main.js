let buttonAnim = document.querySelector(".btn-clignote ")
let competences = document.querySelector("#competences")
// Canvas pour fond animé
const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const colors = ["#FF3F8E", "#04C2C9", "#2E55C1"];

class Particle {
  constructor(){
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw(){
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init(){
  particlesArray = [];
  for(let i=0; i<150; i++){
    particlesArray.push(new Particle());
  }
}
init();

function animate(){
  ctx.clearRect(0,0,canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });

  // lignes entre particules proches
  for(let i=0;i<particlesArray.length;i++){
    for(let j=i;j<particlesArray.length;j++){
      let dx = particlesArray[i].x - particlesArray[j].x;
      let dy = particlesArray[i].y - particlesArray[j].y;
      let distance = Math.sqrt(dx*dx + dy*dy);
      if(distance < 100){
        ctx.strokeStyle = 'rgba(255,255,255,'+ (1-distance/100) +')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", ()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});

buttonAnim.addEventListener("click", () => {
  document.querySelector('#competences').scrollIntoView({
    behavior: 'smooth' 
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("banner")
  const btnClosed = document.getElementById("btnclosed")

    banner.style.visibility = "visible";
    btnClosed.addEventListener("click", () => {
   banner.style.visibility = "hidden";
  })
})






 

 



 


