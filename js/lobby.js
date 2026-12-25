let lobbyFrame = 0;

function drawLobby() {
  lobbyFrame++;
  // Стена класса и пол
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, canvas.width, GROUND_Y);
  ctx.fillStyle = '#decba4';
  ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);
  ctx.fillStyle = '#c4ae82';
  ctx.fillRect(0, GROUND_Y - 12, canvas.width, 12);

  // Зелёная школьная доска
  ctx.fillStyle = '#2d6a4f';
  ctx.fillRect(260, 85, 380, 175);
  ctx.strokeStyle = '#a47148';
  ctx.lineWidth = 8;
  ctx.strokeRect(260, 85, 380, 175);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('Классная работа', 375, 125);
  ctx.font = '15px sans-serif';
  ctx.fillText('Устав школы: стрижка обязательна!', 315, 160);

  // Окно слева
  ctx.fillStyle = '#dff9fb';
  ctx.fillRect(45, 85, 130, 165);
  ctx.fillStyle = '#2ed573';
  ctx.beginPath(); ctx.arc(100, 205, 45, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d1ccc0'; ctx.lineWidth = 6;
  ctx.strokeRect(45, 85, 130, 165);
  // Задняя парта для атмосферы
  drawClassroomDesk(640, GROUND_Y - 52);

  // УЧЕНИК (стоит за партой и смотрит влево на учительницу)
  const sx = 505, sy = GROUND_Y - 82;
  const nervous = Math.sin(lobbyFrame * 0.25) * 1.5;

  // Ноги и туловище ученика
  drawLimb(sx + 14, sy + 52, sx + 10, GROUND_Y, 7, '#130f40');
  drawLimb(sx + 26, sy + 52, sx + 30, GROUND_Y, 7, '#30336b');
  ctx.fillStyle = '#eb4d4b'; ctx.fillRect(sx + 34, sy + 24, 12, 26); // рюкзак
  ctx.fillStyle = '#22a6b3'; ctx.fillRect(sx + 4, sy + 22, 32, 34); // худи

  // Голова и пышная шевелюра (смотрит влево)
  ctx.fillStyle = '#ffbe76';
  ctx.beginPath(); ctx.arc(sx + 17 + nervous, sy + 12, 13, 0, Math.PI * 2); ctx.fill();
  drawBigHair(sx + 24 + nervous, sy + 6, 1.05);

  // Капелька пота от испуга
  ctx.fillStyle = '#74b9ff';
  ctx.beginPath(); ctx.arc(sx - 2, sy + 10 + (lobbyFrame % 20) * 0.4, 3, 0, Math.PI * 2); ctx.fill();

  // Парта ученика перед ним
  drawClassroomDesk(465, GROUND_Y - 52);
  // УЧИТЕЛЬНИЦА (стоит напротив и тянет руку с ножницами)
  const tx = 315, ty = GROUND_Y - 94;
  const reach = Math.sin(lobbyFrame * 0.08) * 14 + 14; // плавно тянет руку вперёд

  drawLimb(tx + 16, ty + 62, tx + 12, GROUND_Y, 8, '#130f40');
  drawLimb(tx + 28, ty + 62, tx + 32, GROUND_Y, 8, '#2c2c54');
  ctx.fillStyle = '#30336b'; ctx.fillRect(tx + 4, ty + 26, 38, 40);

  // Вытянутая рука к голове ученика
  const shoulderX = tx + 34, shoulderY = ty + 32;
  const handX = tx + 82 + reach, handY = ty + 14;
  drawLimb(shoulderX, shoulderY, handX, handY, 6, '#ffbe76');

  // Ножницы прямо возле волос ученика
  drawScissors(handX + 8, handY - 2);

  // Голова, пучок и строгие брови учительницы
  ctx.fillStyle = '#53352d';
  ctx.beginPath(); ctx.arc(tx + 6, ty + 6, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffbe76';
  ctx.beginPath(); ctx.arc(tx + 22, ty + 14, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#53352d';
  ctx.beginPath(); ctx.arc(tx + 20, ty + 12, 14.5, Math.PI * 0.85, Math.PI * 2.05); ctx.fill();
  ctx.strokeStyle = '#130f40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tx + 22, ty + 8); ctx.lineTo(tx + 34, ty + 13); ctx.stroke();
}

function drawClassroomDesk(dx, dy) {
  ctx.fillStyle = '#e17055'; ctx.fillRect(dx, dy, 85, 10);
  ctx.fillStyle = '#636e72';
  ctx.fillRect(dx + 10, dy + 10, 7, 42);
  ctx.fillRect(dx + 68, dy + 10, 7, 42);
}
