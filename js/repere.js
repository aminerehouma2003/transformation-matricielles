// plus grande coordonnée + 20% pour que tout reste visible
function calculerLimite(points) {
  const valeurs = points.flatMap(p => [Math.abs(p.x), Math.abs(p.y)]);
  return (Math.max(...valeurs) || 1) * 1.2;
}

function calculerPas(limite) {
  let pas = 1;
  while (limite / pas > 10) pas = pas * 2;
  while (limite / pas < 5) pas = pas / 2;
  return pas;
}

function versPixel(canvas, limite, x, y) {
  const centre = canvas.width / 2;
  const echelle = centre / limite;
  // - y parce que l'axe y du canvas va vers le bas
  return [centre + x * echelle, centre - y * echelle];
}

function tracerSegment(ctx, depart, arrivee, couleur) {
  ctx.strokeStyle = couleur;
  ctx.beginPath();
  ctx.moveTo(...depart);
  ctx.lineTo(...arrivee);
  ctx.stroke();
}

function dessinerRepere(canvas, limite) {
  const ctx = canvas.getContext("2d");
  const pas = calculerPas(limite);
  const pixel = (x, y) => versPixel(canvas, limite, x, y);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#444";
  ctx.lineWidth = 1;

  for (let i = -10; i <= 10; i++) {
    const valeur = i * pas;
    tracerSegment(ctx, pixel(valeur, -limite), pixel(valeur, limite), "#e5e5e5");
    tracerSegment(ctx, pixel(-limite, valeur), pixel(limite, valeur), "#e5e5e5");
  }

  tracerSegment(ctx, pixel(-limite, 0), pixel(limite, 0), "#444");
  tracerSegment(ctx, pixel(0, -limite), pixel(0, limite), "#444");

  for (let i = -10; i <= 10; i++) {
    if (i === 0) continue;
    const [px, py] = pixel(i * pas, i * pas);
    const centre = canvas.width / 2;
    ctx.fillText(i * pas, px - 6, centre + 15);
    ctx.fillText(i * pas, centre + 5, py + 4);
  }
}

function dessinerPolygone(canvas, limite, points, couleur, suffixe) {
  const ctx = canvas.getContext("2d");
  const sommets = points.map(p => versPixel(canvas, limite, p.x, p.y));

  ctx.beginPath();
  sommets.forEach(sommet => ctx.lineTo(...sommet));
  ctx.closePath();
  ctx.strokeStyle = couleur;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = couleur;
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.font = "bold 13px sans-serif";
  sommets.forEach(([px, py], i) => ctx.fillText("P" + (i + 1) + suffixe, px + 6, py - 6));
}
