const c = document.getElementById('hearts');
const ctx = c.getContext('2d');
function resize(){ c.width = innerWidth; c.height = innerHeight; }
addEventListener('resize', resize); resize();

const hearts = Array.from({length: 80}, () => ({
  x: Math.random()*c.width,
  y: Math.random()*c.height,
  r: 1 + Math.random()*2.2,
  s: .3 + Math.random()*1.2,
  h: Math.random()*360
}));

function drawHeart(x,y,size){
  ctx.beginPath();
  const s = size;
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - s*2, x - s*2, y - s*2, x - s*2, y);
  ctx.bezierCurveTo(x - s*2, y + s*2, x, y + s*2.6, x, y + s*4);
  ctx.bezierCurveTo(x, y + s*2.6, x + s*2, y + s*2, x + s*2, y);
  ctx.bezierCurveTo(x + s*2, y - s*2, x, y - s*2, x, y);
  ctx.closePath();
}

function loop(){
  ctx.clearRect(0,0,c.width,c.height);
  hearts.forEach(h=>{
    h.y -= h.s*0.3; h.x += Math.sin(h.y*0.01)*0.2;
    if(h.y < -10){ h.y = c.height + 10; h.x = Math.random()*c.width; }
    const grd = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r*6);
    grd.addColorStop(0, `hsla(${h.h},100%,70%,.9)`);
    grd.addColorStop(1, `hsla(${(h.h+70)%360},100%,50%,0)`);
    ctx.fillStyle = grd;
    drawHeart(h.x,h.y,h.r);
    ctx.fill();
  });
  requestAnimationFrame(loop);
}
loop();

// ====== contador de dias juntos iniciado em 6 ======
let daysTogether = 6; // começa com 6 dias

function updateDays(){
  const now = new Date();
  document.getElementById('daysTogether').textContent = daysTogether;
  document.getElementById('year').textContent = now.getFullYear();
}

// Atualiza o contador uma vez ao carregar
updateDays();

// Incrementa 1 dia a cada 24 horas (86400000 ms)
setInterval(() => {
  daysTogether++;
  updateDays();
}, 86400000);