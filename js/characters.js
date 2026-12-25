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
    // Поза подката
    ctx.fillStyle = '#eb4d4b'; ctx.fillRect(student.x - 6, student.y + 10, 14, 16);
    ctx.fillStyle = '#22a6b3'; ctx.fillRect(student.x, student.y + 12, student.w + 14, 20);
    ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(student.x + 12, student.y + 8, 12, 0, Math.PI * 2); ctx.fill();
  } else {
    // Задняя нога и рука
    drawLimb(cx, hipY, cx - legSwing, student.y + student.h, 7, '#130f40');
    drawLimb(cx, bodyTop + 6, cx - armSwing, bodyTop + 22, 6, '#ffbe76');

    // Рюкзак и тело
    ctx.fillStyle = '#eb4d4b'; ctx.fillRect(student.x - 8, bodyTop + 2, 13, 26);
    ctx.fillStyle = '#22a6b3'; ctx.fillRect(student.x + 4, bodyTop, student.w - 8, hipY - bodyTop + 4);

    // Передняя нога и рука
    drawLimb(cx, hipY, cx + legSwing, student.y + student.h, 7, '#30336b');
    drawLimb(cx, bodyTop + 6, cx + armSwing, bodyTop + 22, 6, '#ffbe76');

    // Голова и волосы
    ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(cx + 3, student.y + 11 + rb, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2f3640'; ctx.beginPath(); ctx.arc(cx + 1, student.y + 7 + rb, 13, Math.PI, 0); ctx.fill();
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

  // Задняя нога и рука
  drawLimb(tcx, tHipY, tcx - tLeg, teacher.y + teacher.h, 8, '#130f40');
  drawLimb(tcx, tBodyTop + 8, tcx - tArm, tBodyTop + 24, 6, '#ffbe76');

  // Пиджак
  ctx.fillStyle = '#30336b';
  ctx.fillRect(teacher.x + 4, tBodyTop, teacher.w - 8, tHipY - tBodyTop + 4);

  // Передняя нога и рука с указкой
  drawLimb(tcx, tHipY, tcx + tLeg, teacher.y + teacher.h, 8, '#2c2c54');
  const handX = tcx + 18 + tArm * 0.4;
  const handY = tBodyTop + 14;
  drawLimb(tcx + 4, tBodyTop + 8, handX, handY, 6, '#ffbe76');

  // Указка
  ctx.strokeStyle = '#badc58'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(handX, handY); ctx.lineTo(handX + 34, handY - 18); ctx.stroke();

  // Голова и строгие брови
  ctx.fillStyle = '#ffbe76'; ctx.beginPath(); ctx.arc(tcx + 4, teacher.y + 12 + tb, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#130f40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tcx + 2, teacher.y + 6 + tb); ctx.lineTo(tcx + 14, teacher.y + 11 + tb); ctx.stroke();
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
