function drawSchoolBackground() {
  // Кремовая стена и бежевый пол
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, canvas.width, GROUND_Y);
  ctx.fillStyle = '#decba4';
  ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);

  // Плинтус и линия пола
  ctx.fillStyle = '#c4ae82';
  ctx.fillRect(0, GROUND_Y - 12, canvas.width, 12);
  ctx.fillStyle = '#b39b6d';
  ctx.fillRect(0, GROUND_Y, canvas.width, 4);

  const step = 360;
  const shift = (bgOffset * 1.5) % step;

  for (let x = -shift; x < canvas.width + step; x += step) {
    // Потолочная лампа
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 120, 12, 95, 14);
    ctx.strokeStyle = '#d1ccc0';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 120, 12, 95, 14);
    // Двойное окно с видом на небо и деревья
    const wx = x + 20, wy = 65, ww = 135, wh = 165;
    ctx.fillStyle = '#dff9fb';
    ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = '#7bed9f';
    ctx.beginPath(); ctx.arc(wx + 35, wy + 125, 38, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2ed573';
    ctx.beginPath(); ctx.arc(wx + 95, wy + 115, 45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a3cb38';
    ctx.beginPath(); ctx.arc(wx + 65, wy + 145, 35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d1ccc0';
    ctx.lineWidth = 6;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();

    // Блок из 3 синих шкафчиков
    for (let i = 0; i < 3; i++) {
      const lx = x + 175 + i * 52;
      const ly = GROUND_Y - 255;
      ctx.fillStyle = '#548ca8';
      ctx.fillRect(lx, ly, 48, 243);
      ctx.strokeStyle = '#334257';
      ctx.lineWidth = 2;
      ctx.strokeRect(lx, ly, 48, 243);
      ctx.fillStyle = '#334257';
      ctx.fillRect(lx + 14, ly + 18, 20, 3);
      ctx.fillRect(lx + 14, ly + 25, 20, 3);
      ctx.fillRect(lx + 38, ly + 115, 4, 16);
    }
    // Ученики на заднем плане у шкафчиков
    drawBgStudent(x + 210, GROUND_Y - 12, '#e17055', '#0984e3', false);
    drawBgStudent(x + 265, GROUND_Y - 12, '#fdcb6e', '#6c5ce7', true);
  }

  // Облачко с фразой учителя во время погони
  if (gameActive) {
    const bx = teacher.x + 10;
    const by = teacher.y - 52;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#2f3640';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, 130, 34, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#d63031';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('ПОДСТРИГИСЬ!', bx + 13, by + 22);
  }
}

function drawBgStudent(x, footY, shirtColor, pantsColor, isGirl) {
  ctx.save();
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = pantsColor;
  ctx.fillRect(x - 8, footY - 45, 7, 45);
  ctx.fillRect(x + 2, footY - 45, 7, 45);
  ctx.fillStyle = shirtColor;
  ctx.fillRect(x - 11, footY - 88, 23, 45);
  ctx.fillStyle = '#ffbe76';
  ctx.beginPath(); ctx.arc(x, footY - 101, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isGirl ? '#d63031' : '#2d3436';
  ctx.beginPath(); ctx.arc(x - 1, footY - 104, 11, Math.PI, 0); ctx.fill();
  if (isGirl) ctx.fillRect(x - 12, footY - 104, 6, 22);
  ctx.restore();
}
