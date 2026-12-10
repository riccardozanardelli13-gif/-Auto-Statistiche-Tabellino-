// Funzione per generare e renderizzare il logo dell'app su un Canvas HTML5 (1:1)
function drawAppLogo(canvasId = 'app-logo-canvas', size = 512) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) {
    console.error(`Elemento canvas con id "${canvasId}" non trovato.`);
    return;
  }

  // Imposta dimensioni 1:1 ad alta risoluzione
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  // Abilita antialiasing nitido
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // --- 1. SFONDO GIALLO VIBRANTE (Stile sportivo/atletico) ---
  ctx.fillStyle = '#FFC700';
  ctx.fillRect(0, 0, size, size);

  // Scala per rendere il disegno reattivo alla dimensione del canvas
  const scale = size / 512;
  ctx.save();
  ctx.scale(scale, scale);

  // Spostiamo l'origine al centro per posizionare il simbolo in modo armonioso
  ctx.translate(256, 260);

  // --- STILE LINEE (Solo nero puro, spessore deciso, stile Nike/Jordan) ---
  ctx.strokeStyle = '#000000';
  ctx.fillStyle = '#000000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // --- 2. LAPTOP (Struttura essenziale di fondo) ---
  ctx.lineWidth = 10;
  
  // Schermo (Retro/Profilo minimale)
  ctx.beginPath();
  ctx.roundRect(-105, -115, 210, 135, 12);
  ctx.stroke();

  // Base del computer (Profilo geometrico moderno)
  ctx.beginPath();
  ctx.moveTo(-135, 20);
  ctx.lineTo(135, 20);
  ctx.lineTo(115, 45);
  ctx.lineTo(-115, 45);
  ctx.closePath();
  ctx.stroke();

  // Fessura trackpad/apertura (Tratto singolo)
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-35, 33);
  ctx.lineTo(35, 33);
  ctx.stroke();

  // --- 3. CLIPBOARD / DATA SHEET (Prospettiva scout/statistiche) ---
  ctx.lineWidth = 10;
  // Tavoletta/Foglio
  ctx.beginPath();
  ctx.roundRect(-55, -155, 110, 150, 8);
  ctx.fillStyle = '#FFC700'; // Copre lo schermo dietro mantenendo lo sfondo
  ctx.fill();
  ctx.stroke();

  // Molletta superiore (Clip)
  ctx.beginPath();
  ctx.roundRect(-22, -170, 44, 20, 5);
  ctx.fillStyle = '#FFC700';
  ctx.fill();
  ctx.stroke();
  
  // Foro della molletta
  ctx.beginPath();
  ctx.arc(0, -160, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#000000';
  ctx.fill();

  // Tabella / Righe di scouting (Grid Excel ultra-minimalista)
  ctx.lineWidth = 6;
  const gridY = -135;
  const gridH = 110;
  const gridW = 86;
  const gridX = -43;

  // Contorno tabella
  ctx.beginPath();
  ctx.roundRect(gridX, gridY, gridW, gridH, 4);
  ctx.stroke();

  // Righe orizzontali (Griglia)
  ctx.lineWidth = 4;
  for (let i = 1; i <= 5; i++) {
    const y = gridY + (gridH / 6) * i;
    ctx.beginPath();
    ctx.moveTo(gridX, y);
    ctx.lineTo(gridX + gridW, y);
    ctx.stroke();
  }

  // Linea verticale divisoria della tabella
  ctx.beginPath();
  ctx.moveTo(gridX + gridW * 0.35, gridY);
  ctx.lineTo(gridX + gridW * 0.35, gridY + gridH);
  ctx.stroke();

  // --- 4. TRAIETTORIA DINAMICA (Swoosh/Arc atletico) ---
  ctx.lineWidth = 10;
  ctx.beginPath();
  // Arco fluido che parte dalla griglia dati e scatta verso la palla
  ctx.moveTo(-60, -10);
  ctx.bezierCurveTo(-90, 45, 10, 45, 60, 5);
  ctx.stroke();

  // Piccolo dettaglio di scia dinamica (secondo arco sottile)
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-45, 15);
  ctx.bezierCurveTo(-65, 45, 5, 42, 45, 14);
  ctx.stroke();

  // --- 5. PALLA DA BASKET (Geometrica, iconica, Nike style) ---
  const ballX = 95;
  const ballY = -10;
  const ballRadius = 42;

  // Cerchio esterno palla
  ctx.lineWidth = 10;
  ctx.fillStyle = '#FFC700';
  ctx.beginPath();
  ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cuciture caratteristiche del basket (Tratti curvi precisi)
  ctx.lineWidth = 6;
  
  // Cucitura orizzontale / trasversale
  ctx.beginPath();
  ctx.arc(ballX - 45, ballY - 15, 65, -0.4, 0.6);
  ctx.stroke();

  // Cucitura verticale / arcuata
  ctx.beginPath();
  ctx.arc(ballX - 10, ballY - 45, 65, 0.9, 1.9);
  ctx.stroke();

  // Linea diagonale dinamica interna
  ctx.beginPath();
  ctx.moveTo(ballX - 30, ballY + 28);
  ctx.quadraticCurveTo(ballX, ballY, ballX + 30, ballY - 28);
  ctx.stroke();

  ctx.restore();
}

// Esegui la funzione al caricamento della pagina
window.addEventListener('DOMContentLoaded', () => {
  drawAppLogo('app-logo-canvas', 512);
});
