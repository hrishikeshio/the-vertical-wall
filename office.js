/* ==========================================================================
   THE LAST BORING SLIDE — Authentic Corporate Slide 3 Chart & Live Fracture
   Draws the deadpan Excel/PowerPoint chart on a 1600x900 canvas, animates
   the "Series 1" line ripping vertically out of the box, cracks the slide,
   and hands the exact fractured canvas to Three.js for the 80-shard 3D explosion!
   ========================================================================== */

export function createOfficeChart(canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1600;
  const H = 900;
  canvas.width = W;
  canvas.height = H;

  // Pre-generate jagged radial glass-fracture cracks from impact point (x=495, y=420)
  const impactX = 505;
  const impactY = 430;
  const cracks = Array.from({ length: 18 }, (_, i) => {
    const baseAngle = (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
    const pts = [{ x: impactX, y: impactY }];
    let cx = impactX, cy = impactY, ang = baseAngle;
    for (let s = 0; s < 7; s++) {
      const len = 70 + Math.random() * 140;
      ang += (Math.random() - 0.5) * 0.45;
      cx += Math.cos(ang) * len;
      cy += Math.sin(ang) * len;
      pts.push({ x: cx, y: cy });
    }
    return pts;
  });

  function draw(ruptureP = 0) {
    // 1. Sterile white PowerPoint slide background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Subtle corporate navy top accent rule
    ctx.fillStyle = '#1f4e79';
    ctx.fillRect(0, 0, W, 12);

    // Slide header
    ctx.fillStyle = '#1f4e79';
    ctx.font = '600 48px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillText('AI Progress (Projected)', 96, 126);

    ctx.fillStyle = '#6b7280';
    ctx.font = '400 22px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillText('Long-Range Enterprise Capability Forecast · Consensus Linear Model (2025–2070)', 96, 166);

    // Thin divider
    ctx.fillStyle = '#d9e2ec';
    ctx.fillRect(96, 190, W - 192, 2);

    // 2. Authentic Excel/PowerPoint Chart Frame
    const cx = 140, cy = 248, cw = W - 280, ch = 500;
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, cy, cw, ch);

    // Horizontal gridlines & Y ticks
    ctx.font = '400 18px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillStyle = '#6b7280';
    for (let i = 0; i <= 5; i++) {
      const gy = cy + ch - (ch * i) / 5;
      ctx.strokeStyle = i === 0 ? '#9ca3af' : '#e5e7eb';
      ctx.beginPath();
      ctx.moveTo(cx, gy);
      ctx.lineTo(cx + cw, gy);
      ctx.stroke();
      ctx.fillText(`${i * 20}%`, cx - 54, gy + 6);
    }

    // X-axis year labels: 2025, 2030, 2040, 2050, 2060, 2070
    const years = ['2025', '2030', '2040', '2050', '2060', '2070'];
    years.forEach((yr, idx) => {
      const gx = cx + 60 + ((cw - 120) * idx) / (years.length - 1);
      ctx.fillStyle = '#4b5563';
      ctx.fillText(yr, gx - 20, cy + ch + 34);
    });

    // Legend: "Series 1"
    ctx.fillStyle = '#4472c4';
    ctx.fillRect(cx + cw - 170, cy + 28, 34, 5);
    ctx.fillStyle = '#374151';
    ctx.font = '500 18px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillText('Series 1', cx + cw - 126, cy + 36);

    // Boring gentle corporate blue line (2025 -> 2070)
    ctx.save();
    ctx.strokeStyle = ruptureP > 0.15 ? 'rgba(68, 114, 196, 0.35)' : '#4472c4';
    ctx.lineWidth = 4.5;
    if (ruptureP > 0.15) ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(cx + 60, cy + ch - 46);
    ctx.bezierCurveTo(
      cx + cw * 0.35, cy + ch - 110,
      cx + cw * 0.68, cy + ch - 230,
      cx + cw - 60, cy + 90
    );
    ctx.stroke();
    ctx.restore();

    // Corporate footer & Slide number 3
    ctx.fillStyle = '#9ca3af';
    ctx.font = '400 16px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillText('CONFIDENTIAL · INTERNAL STRATEGY DECK', 96, H - 40);
    ctx.fillStyle = '#4b5563';
    ctx.font = '600 18px "Segoe UI", Calibri, Arial, sans-serif';
    ctx.fillText('3', W - 104, H - 40);

    // 3. THE RUPTURE ANIMATION (ruptureP: 0 -> 1)
    if (ruptureP > 0) {
      const p = Math.min(1, ruptureP);
      const startX = cx + 60;
      const startY = cy + ch - 46;
      const breakX = cx + 225; // right around 2026–2028!
      const topTargetY = -40; // punches straight through the corporate header & top of slide!

      // Draw blazing vermilion exponential line tearing straight out of the Excel chart!
      ctx.save();
      ctx.strokeStyle = '#ff3b14';
      ctx.lineWidth = 6 + p * 8;
      ctx.shadowColor = '#ff3b14';
      ctx.shadowBlur = 24 * p;
      ctx.beginPath();
      const steps = Math.max(4, Math.floor(p * 90));
      for (let i = 0; i <= steps; i++) {
        const u = i / 90;
        let px, py;
        if (u < 0.28) {
          const k = u / 0.28;
          px = startX + (breakX - startX) * k;
          py = startY - k * 28;
        } else {
          const k = (u - 0.28) / 0.72;
          const jitter = (Math.random() - 0.5) * 14 * k * p;
          px = breakX + Math.pow(k, 0.7) * 145 + jitter;
          py = (startY - 28) - Math.pow(k, 2.35) * (startY - topTargetY);
        }
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Shatter fracture cracks spiderwebbing outward once line smashes the chart top
      if (p > 0.35) {
        const crackP = (p - 0.35) / 0.65;
        ctx.save();
        cracks.forEach((pts, idx) => {
          const segCount = Math.max(1, Math.floor(crackP * (pts.length - 1)));
          // Dark fissure
          ctx.strokeStyle = '#090b10';
          ctx.lineWidth = idx % 3 === 0 ? 4.2 : 2.2;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let s = 1; s <= segCount; s++) ctx.lineTo(pts[s].x, pts[s].y);
          ctx.stroke();

          // Glowing molten/cyan light leaking from behind the cracked corporate slide!
          ctx.strokeStyle = idx % 2 === 0 ? 'rgba(255, 81, 28, 0.9)' : 'rgba(72, 236, 255, 0.85)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });
        ctx.restore();

        // System Reality Breach Stamp
        ctx.save();
        ctx.fillStyle = '#090b10';
        ctx.fillRect(cx + 390, cy + 120, 470, 92);
        ctx.strokeStyle = '#ff3b14';
        ctx.lineWidth = 3;
        ctx.strokeRect(cx + 390, cy + 120, 470, 92);
        ctx.fillStyle = '#ff4d1a';
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.fillText('ERR // LINEAR MODEL INVALID', cx + 416, cy + 158);
        ctx.fillStyle = '#48ecff';
        ctx.font = '500 16px "JetBrains Mono", monospace';
        ctx.fillText('Y-AXIS OVERFLOW · ANCHOR BIAS BREACHED', cx + 416, cy + 190);
        ctx.restore();
      }
    }
  }

  // Initial clean boring corporate chart
  draw(0);

  return {
    draw,
    canvas
  };
}
