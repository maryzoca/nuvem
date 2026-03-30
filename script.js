function drawCloud() {
    ctx.save();
    
    // Sombra/Brilho externo suave para dar profundidade
    ctx.shadowBlur = 30;
    ctx.shadowColor = "rgba(255, 255, 255, 0.4)";
    
    // Degradê radial para a nuvem
    const grad = ctx.createRadialGradient(mouse.x, mouse.y - 10, 0, mouse.x, mouse.y, 80);
    grad.addColorStop(0, "#ffffff"); 
    grad.addColorStop(1, "#e0e0e0"); 
    ctx.fillStyle = grad;

    // Desenhamos cada parte da nuvem e preenchemos individualmente
    // Isso evita que o Canvas tente "ligar os pontos" de forma errada
    const circles = [
        { x: mouse.x, y: mouse.y, r: 45 },
        { x: mouse.x - 38, y: mouse.y + 8, r: 35 },
        { x: mouse.x + 38, y: mouse.y + 8, r: 35 },
        { x: mouse.x - 18, y: mouse.y - 22, r: 30 },
        { x: mouse.x + 18, y: mouse.y - 22, r: 30 }
    ];

    circles.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.restore();
}