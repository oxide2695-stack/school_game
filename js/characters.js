function drawCharacters() {
  const runCycle = frame * 0.32;
  const legSwing = student.grounded && !student.sliding ? Math.sin(runCycle) * 14 : 0;
  const armSwing = student.grounded && !student.sliding ? Math.cos(runCycle) * 14 : 0;
  const rb = student.grounded && !student.sliding ? Math.abs(Math.sin(runCycle)) * -4 : 0;

  // УЧЕНИК
  ctx.save();
  if (student.stumbleTimer > 0 && Math.floor(frame / 3) % 2 === 0) ctx.globalAlpha = 0.5;

  const cx = student.x + student.w / 2;
  const bodyTop = student.y + 22 + rb;
  const hipY = student.y + student.h - 18;

  if (student.sliding) {
    ctx.fillStyle = '#eb4d4b'; ctx.fillRect(student.x - 6, student.y + 10, 14, 16);
    ctx.fillStyle = '#22a6b3'; ctx.fillRect(student.x, student.y + 12, student.w + 14, 20);
    ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(student.x + 12, student.y + 8, 12, 0, Math.PI * 2); ctx.fill();
    drawBigHair(student.x + 6, student.y + 4, 0.85);
  } else {
    drawLimb(cx, hipY, cx - legSwing, student.y + student.h, 7, '#130f40');
    drawLimb(cx, bodyTop + 6, cx - armSwing, bodyTop + 22, 6, '#ffbe76');
    ctx.fillStyle = '#eb4d4b'; ctx.fillRect(student.x - 8, bodyTop + 2, 13, 26);
    ctx.fillStyle = '#22a6b3'; ctx.fillRect(student.x + 4, bodyTop, student.w - 8, hipY - bodyTop + 4);
    drawLimb(cx, hipY, cx + legSwing, student.y + student.h, 7, '#30336b');
    drawLimb(cx, bodyTop + 6, cx + armSwing, bodyTop + 22, 6, '#ffbe76');
    ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(cx + 3, student.y + 11 + rb, 13, 0, Math.PI * 2); ctx.fill();
    drawBigHair(cx, student.y + 5 + rb, 1);
  }
  ctx.restore();
  // УЧИТЕЛЬ
  const tCycle = frame * 0.36;
  const tLeg = Math.sin(tCycle) * 15;
  const tArm = Math.cos(tCycle) * 14;
  const tb = Math.abs(Math.sin(tCycle)) * -4;

  const tcx = teacher.x + teacher.w / 2;
  const tBodyTop = teacher.y + 24 + tb;
  const tHipY = teacher.y + teacher.h - 22;

  drawLimb(tcx, tHipY, tcx - tLeg, teacher.y + teacher.h, 8, '#130f40');
  drawLimb(tcx, tBodyTop + 8, tcx - tArm, tBodyTop + 24, 6, '#ffbe76');

  ctx.fillStyle = '#30336b';
  ctx.fillRect(teacher.x + 4, tBodyTop, teacher.w - 8, tHipY - tBodyTop + 4);

  drawLimb(tcx, tHipY, tcx + tLeg, teacher.y + teacher.h, 8, '#2c2c54');
  const handX = tcx + 18 + tArm * 0.4;
  const handY = tBodyTop + 14;
  drawLimb(tcx + 4, tBodyTop + 8, handX, handY, 6, '#ffbe76');

  // Ножницы в руке
  drawScissors(handX + 4, handY - 2);

  // Голова и строгие брови
  ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(tcx + 4, teacher.y + 12 + tb, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#130f40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tcx + 2, teacher.y + 6 + tb); ctx.lineTo(tcx + 14, teacher.y + 11 + tb); ctx.stroke();
}
function drawBigHair(hx, hy, scale) {
  const wave = Math.sin(frame * 0.4) * 2.5;
  ctx.fillStyle = '#2f3640';
  const puffs = [
    [-12, 2, 11], [-16, -6, 12], [-8, -14, 13],
    [2, -16, 13], [11, -11, 11], [-20, 4, 10]
  ];
  for (const [dx, dy, r] of puffs) {
    ctx.beginPath();
    ctx.arc(hx + dx * scale - wave * 0.5, hy + dy * scale + wave * 0.3, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawScissors(sx, sy) {
  const snip = Math.abs(Math.sin(frame * 0.45)) * 0.45;
  ctx.save();
  ctx.translate(sx, sy);
  // Лезвия
  ctx.strokeStyle = '#95afc0'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-snip) * 24, Math.sin(-snip) * 24); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(snip) * 24, Math.sin(snip) * 24); ctx.stroke();
  // Кольца ручек
  ctx.strokeStyle = '#eb4d4b'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(-4, -5, 4, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-4, 5, 4, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawLimb(x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
