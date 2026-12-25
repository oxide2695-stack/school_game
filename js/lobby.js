let lobbyFrame = 0;

function drawLobby() {
  lobbyFrame++;
  ctx.save();
  // Приближаем сцену в 1.32 раза с фокусом на ученике и учительнице
  ctx.translate(-145, -105);
  ctx.scale(1.32, 1.32);

  // Стена и пол класса
  ctx.fillStyle = '#f5eedc'; ctx.fillRect(0, 0, canvas.width, GROUND_Y);
  ctx.fillStyle = '#decba4'; ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);
  ctx.fillStyle = '#c4ae82'; ctx.fillRect(0, GROUND_Y - 12, canvas.width, 12);

  // Реалистичное окно с видом на школьный двор
  const wx = 125, wy = 105, ww = 165, wh = 175;
  ctx.fillStyle = '#74b9ff'; ctx.fillRect(wx, wy, ww, wh); // небо
  ctx.fillStyle = '#ffeaa7'; ctx.beginPath(); ctx.arc(wx + 135, wy + 32, 18, 0, Math.PI * 2); ctx.fill(); // солнце
  // Облака
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.arc(wx + 42, wy + 35, 14, 0, Math.PI * 2); ctx.arc(wx + 58, wy + 35, 18, 0, Math.PI * 2); ctx.fill();
  // Трава на улице
  ctx.fillStyle = '#55efc4'; ctx.fillRect(wx, wy + 135, ww, 40);
  // Деревья со стволами
  for (const [tx, th] of [[wx + 35, 65], [wx + 115, 78]]) {
    ctx.fillStyle = '#6d4c41'; ctx.fillRect(tx - 5, wy + 135 - th, 10, th);
    ctx.fillStyle = '#2ed573'; ctx.beginPath(); ctx.arc(tx, wy + 135 - th, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7bed9f'; ctx.beginPath(); ctx.arc(tx - 8, wy + 128 - th, 16, 0, Math.PI * 2); ctx.fill();
  }
  // Рама и подоконник
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.strokeRect(wx, wy, ww, wh);
  ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh);
  ctx.moveTo(wx, wy + 55); ctx.lineTo(wx + ww, wy + 55); ctx.stroke();
  ctx.fillStyle = '#dfe6e9'; ctx.fillRect(wx - 8, wy + wh, ww + 16, 10);
  // Зелёная доска с мелом и часами сверху
  ctx.fillStyle = '#2d6a4f'; ctx.fillRect(320, 115, 360, 155);
  ctx.strokeStyle = '#a47148'; ctx.lineWidth = 8; ctx.strokeRect(320, 115, 360, 155);
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(500, 88, 18, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2f3640'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(500, 88); ctx.lineTo(500, 76); ctx.moveTo(500, 88); ctx.lineTo(510, 88); ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Классная работа', 430, 150);
  ctx.font = '14px sans-serif';
  ctx.fillText('Правило №1: длинные волосы запрещены!', 355, 182);

  // Учительский стол слева с глобусом и тетрадями
  drawClassroomDesk(230, GROUND_Y - 54, true);
  ctx.fillStyle = '#d63031'; ctx.fillRect(245, GROUND_Y - 64, 34, 10); // тетради
  ctx.fillStyle = '#0984e3'; ctx.beginPath(); ctx.arc(295, GROUND_Y - 72, 12, 0, Math.PI * 2); ctx.fill(); // глобус
  ctx.strokeStyle = '#636e72'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(295, GROUND_Y - 60); ctx.lineTo(295, GROUND_Y - 54); ctx.stroke();

  // Ряды парт на заднем и переднем плане
  drawClassroomDesk(410, GROUND_Y - 48, false);
  drawClassroomDesk(625, GROUND_Y - 48, false);
  drawClassroomDesk(645, GROUND_Y - 54, true);
  // УЧЕНИК (стоит за партой в центре)
  const sx = 520, sy = GROUND_Y - 82;
  const nervous = Math.sin(lobbyFrame * 0.25) * 1.5;
  drawLimb(sx + 14, sy + 52, sx + 10, GROUND_Y, 7, '#130f40');
  drawLimb(sx + 26, sy + 52, sx + 30, GROUND_Y, 7, '#30336b');
  ctx.fillStyle = '#eb4d4b'; ctx.fillRect(sx + 34, sy + 24, 12, 26);
  ctx.fillStyle = '#22a6b3'; ctx.fillRect(sx + 4, sy + 22, 32, 34);
  ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(sx + 17 + nervous, sy + 12, 13, 0, Math.PI * 2); ctx.fill();
  drawBigHair(sx + 24 + nervous, sy + 6, 1.05);
  ctx.fillStyle = '#74b9ff'; ctx.beginPath(); ctx.arc(sx - 2, sy + 10 + (lobbyFrame % 20) * 0.4, 3, 0, Math.PI * 2); ctx.fill();

  // Парта ученика на переднем плане
  drawClassroomDesk(485, GROUND_Y - 54, true);

  // УЧИТЕЛЬНИЦА (тянет руку с ножницами к его волосам)
  const tx = 345, ty = GROUND_Y - 94;
  const reach = Math.sin(lobbyFrame * 0.08) * 12 + 12;
  drawLimb(tx + 16, ty + 62, tx + 12, GROUND_Y, 8, '#130f40');
  drawLimb(tx + 28, ty + 62, tx + 32, GROUND_Y, 8, '#2c2c54');
  ctx.fillStyle = '#30336b'; ctx.fillRect(tx + 4, ty + 26, 38, 40);

  const handX = tx + 82 + reach, handY = ty + 14;
  drawLimb(tx + 34, ty + 32, handX, handY, 6, '#ffbe76');
  drawScissors(handX + 8, handY - 2);

  ctx.fillStyle = '#53352d'; ctx.beginPath(); ctx.arc(tx + 6, ty + 6, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(tx + 22, ty + 14, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#53352d'; ctx.beginPath(); ctx.arc(tx + 20, ty + 12, 14.5, Math.PI * 0.85, Math.PI * 2.05); ctx.fill();
  ctx.strokeStyle = '#130f40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tx + 22, ty + 8); ctx.lineTo(tx + 34, ty + 13); ctx.stroke();

  ctx.restore();
}

function drawClassroomDesk(dx, dy, isFront) {
  ctx.save();
  if (!isFront) ctx.globalAlpha = 0.65;
  // Стул
  ctx.fillStyle = '#b2bec3'; ctx.fillRect(dx + 58, dy - 16, 6, 36);
  ctx.fillStyle = '#e17055'; ctx.fillRect(dx + 44, dy + 16, 22, 5);
  // Парта
  ctx.fillStyle = '#e17055'; ctx.fillRect(dx, dy, 88, 10);
  ctx.fillStyle = '#636e72';
  ctx.fillRect(dx + 10, dy + 10, 7, GROUND_Y - dy - 10);
  ctx.fillRect(dx + 70, dy + 10, 7, GROUND_Y - dy - 10);
  ctx.restore();
}
