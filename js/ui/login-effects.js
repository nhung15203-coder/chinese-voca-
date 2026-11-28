/**
 * Real Artwork Region Physics:
 * - Physical pendulum swing on actual lanterns from login-bg.jpg (with clean backdrop fill)
 * - Seamless edge-feathered wind sway on actual plum blossom branches
 * - Continuous flowing waterfall streams, mist & winding river shimmer
 */
(function (root) {
  'use strict';
  root.AppRegistry = root.AppRegistry || {};
  const R = root.AppRegistry;

  let animFrameId = null;

  function getCoverRect(cw, ch, iw, ih) {
    const imgRatio = (iw && ih) ? (iw / ih) : (16 / 9);
    const canvasRatio = cw / (ch || 1);
    let drawW, drawH, offsetX, offsetY;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
      offsetX = 0;
      offsetY = (ch - drawH) / 2;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
      offsetX = (cw - drawW) / 2;
      offsetY = 0;
    }
    return { x: offsetX, y: offsetY, w: drawW, h: drawH };
  }

  function initLoginEffects() {
    const view = document.getElementById('viewRoleSelect');
    const canvas = document.getElementById('loginCanvas');
    const bgImg = document.getElementById('loginBgLayer');
    if (!view || !canvas || !bgImg) return;

    view.classList.remove('login-scene-leaving');

    if (bgImg.complete && bgImg.naturalWidth > 0) {
      startRealPhysicsLoop(canvas, view, bgImg);
    } else {
      bgImg.onload = () => startRealPhysicsLoop(canvas, view, bgImg);
    }
  }

  function startRealPhysicsLoop(canvas, view, bgImg) {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const iw = bgImg.naturalWidth || 1408;
    const ih = bgImg.naturalHeight || 768;

    // Lồng đèn thật trên mái hiên (tọa độ chuẩn hóa trên ảnh gốc)
    const lanterns = [
      { nx: 0.264, ny: 0.392, nw: 0.044, nh: 0.205, bgOffsetNx: 0.048, phase: 0.4, maxDeg: 4.8 },
      { nx: 0.172, ny: 0.425, nw: 0.032, nh: 0.135, bgOffsetNx: -0.034, phase: 1.9, maxDeg: 4.0 },
      { nx: 0.343, ny: 0.598, nw: 0.024, nh: 0.115, bgOffsetNx: 0.026, phase: 3.1, maxDeg: 5.2 },
      { nx: 0.428, ny: 0.680, nw: 0.020, nh: 0.092, bgOffsetNx: 0.022, phase: 4.4, maxDeg: 4.5 }
    ];

    // Hạt thác nước & dòng suối
    const waterfallDrops = Array.from({ length: 48 }, () => ({
      progress: Math.random(),
      lane: (Math.random() - 0.5) * 0.024,
      speed: 0.0085 + Math.random() * 0.0095,
      len: 0.020 + Math.random() * 0.025,
      alpha: 0.24 + Math.random() * 0.34
    }));

    const mistPuffs = Array.from({ length: 16 }, () => ({
      nx: 0.482 + Math.random() * 0.045,
      ny: 0.635 + Math.random() * 0.03,
      r: 0.016 + Math.random() * 0.022,
      vx: (Math.random() - 0.3) * 0.00025,
      vy: -(0.00018 + Math.random() * 0.00025),
      life: Math.random()
    }));

    const streamRipples = Array.from({ length: 26 }, () => ({
      progress: Math.random(),
      speed: 0.0032 + Math.random() * 0.0035,
      width: 0.008 + Math.random() * 0.012,
      alpha: 0.2 + Math.random() * 0.24
    }));

    const petals = Array.from({ length: 28 }, (_, i) => ({
      nx: Math.random() * 0.28,
      ny: i % 2 === 0 ? Math.random() * 0.18 : 0.72 + Math.random() * 0.26,
      size: 3.5 + Math.random() * 4,
      vx: 0.00035 + Math.random() * 0.0005,
      vy: 0.00025 + Math.random() * 0.00038,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.035,
      alpha: 0.45 + Math.random() * 0.45
    }));

    // Vẽ vùng cành hoa đung đưa theo dải ngang/dọc mượt (không lộ đường ghép)
    function drawSwayingBranch(rect, nx, ny, nw, nh, anchorBottom, windAngleRad) {
      const strips = 18;
      const sx = nx * iw;
      const sy = ny * ih;
      const sw = nw * iw;
      const sh = nh * ih;
      const dx = rect.x + nx * rect.w;
      const dy = rect.y + ny * rect.h;
      const dw = nw * rect.w;
      const dh = nh * rect.h;

      for (let i = 0; i < strips; i++) {
        const f = i / strips;
        // Neo cố định ở gốc cành hoa, ngọn cành đung đưa mạnh nhất và mờ dần về mép
        const swayFactor = anchorBottom ? Math.sin((1 - f) * Math.PI * 0.85) : Math.sin(f * Math.PI * 0.85);
        const shiftX = Math.sin(windAngleRad) * swayFactor * (rect.w * 0.009);
        const shiftY = Math.cos(windAngleRad * 1.4) * swayFactor * (rect.h * 0.004);

        const stripSy = sy + (i / strips) * sh;
        const stripSh = sh / strips + 1;
        const stripDy = dy + (i / strips) * dh + shiftY;
        const stripDh = dh / strips + 1;

        ctx.drawImage(bgImg, sx, stripSy, sw, stripSh, dx + shiftX, stripDy, dw, stripDh);
      }
    }

    function draw(now) {
      if (view.classList.contains('hidden')) {
        animFrameId = null;
        return;
      }

      const t = now * 0.001;
      const rect = getCoverRect(canvas.width, canvas.height, iw, ih);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Vẽ nền tĩnh chuẩn 100% ảnh gốc
      ctx.drawImage(bgImg, rect.x, rect.y, rect.w, rect.h);

      // Gió tự nhiên đa tần số
      const windWave = Math.sin(t * 1.2) * 0.6 + Math.sin(t * 2.5) * 0.28 + Math.cos(t * 3.9) * 0.12;

      // 1. Cây hoa đào trên trái & dưới trái đung đưa thật theo gió
      drawSwayingBranch(rect, 0.0, 0.0, 0.30, 0.20, false, windWave * 1.3);
      drawSwayingBranch(rect, 0.0, 0.72, 0.24, 0.28, true, windWave * 1.5 + 0.6);

      // 2. Lồng đèn thật trên mái hiên đung đưa vật lý quanh dây treo phía trên
      for (const l of lanterns) {
        const sx = l.nx * iw;
        const sy = l.ny * ih;
        const sw = l.nw * iw;
        const sh = l.nh * ih;

        const dx = rect.x + l.nx * rect.w;
        const dy = rect.y + l.ny * rect.h;
        const dw = l.nw * rect.w;
        const dh = l.nh * rect.h;

        // Xóa bóng lồng đèn tĩnh bằng nền ngay kế bên
        const bgSx = Math.max(0, Math.min(iw - sw, (l.nx + l.bgOffsetNx) * iw));
        ctx.drawImage(bgImg, bgSx, sy, sw, sh, dx, dy, dw, dh);

        // Xoay lồng đèn thật quanh điểm treo trên cùng
        const gust = Math.sin(t * 1.35 + l.phase) * 0.65 + Math.sin(t * 2.9 + l.phase) * 0.35;
        const angleRad = (gust * l.maxDeg * Math.PI) / 180;
        const pivotX = dx + dw * 0.5;
        const pivotY = dy;

        ctx.save();
        ctx.translate(pivotX, pivotY);
        ctx.rotate(angleRad);
        ctx.drawImage(bgImg, sx, sy, sw, sh, -dw * 0.5, 0, dw, dh);

        // Quầng sáng ấm thở nhẹ quanh lồng đèn đang đung đưa
        const glowR = dw * 1.35;
        const gGrad = ctx.createRadialGradient(0, dh * 0.42, 1, 0, dh * 0.42, glowR);
        gGrad.addColorStop(0, `rgba(255, 220, 120, ${0.24 + 0.08 * Math.sin(t * 3 + l.phase)})`);
        gGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = gGrad;
        ctx.beginPath();
        ctx.arc(0, dh * 0.42, glowR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Thác nước chảy liên tục từ đỉnh vách đá
      ctx.save();
      ctx.lineCap = 'round';
      for (const d of waterfallDrops) {
        d.progress += d.speed;
        if (d.progress > 1) {
          d.progress = 0;
          d.lane = (Math.random() - 0.5) * 0.024;
        }
        const wx = rect.x + (0.496 + d.lane) * rect.w;
        const wy1 = rect.y + (0.505 + d.progress * 0.14) * rect.h;
        const wy2 = wy1 + d.len * rect.h;
        ctx.strokeStyle = `rgba(255, 248, 235, ${d.alpha})`;
        ctx.lineWidth = Math.max(1.2, rect.w * 0.0018);
        ctx.beginPath();
        ctx.moveTo(wx, wy1);
        ctx.lineTo(wx, wy2);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Sương mù ở chân thác
      for (const m of mistPuffs) {
        m.life += 0.007;
        m.nx += m.vx;
        m.ny += m.vy;
        if (m.life >= 1) {
          m.life = 0;
          m.nx = 0.482 + Math.random() * 0.04;
          m.ny = 0.635 + Math.random() * 0.025;
        }
        const mx = rect.x + m.nx * rect.w;
        const my = rect.y + m.ny * rect.h;
        const mr = m.r * rect.w * (0.8 + m.life * 0.6);
        const alpha = Math.sin(m.life * Math.PI) * 0.25;
        const mGrad = ctx.createRadialGradient(mx, my, 1, mx, my, mr);
        mGrad.addColorStop(0, `rgba(255, 245, 235, ${alpha})`);
        mGrad.addColorStop(1, 'rgba(255, 245, 235, 0)');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Dòng suối uốn lượn bên dưới thác
      ctx.save();
      for (const s of streamRipples) {
        s.progress += s.speed;
        if (s.progress > 1) s.progress = 0;
        const sy = rect.y + (0.66 + s.progress * 0.29) * rect.h;
        const curveX = 0.50 + Math.sin(s.progress * Math.PI * 1.6) * 0.045;
        const sx = rect.x + curveX * rect.w;
        const sw = s.width * rect.w;
        const alpha = Math.sin(s.progress * Math.PI) * s.alpha;
        ctx.strokeStyle = `rgba(255, 240, 220, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx - sw, sy);
        ctx.lineTo(sx + sw, sy + 2);
        ctx.stroke();
      }
      ctx.restore();

      // 6. Cánh hoa đào bay ra từ cành hoa
      for (const p of petals) {
        p.nx += p.vx + windWave * 0.00025;
        p.ny += p.vy + Math.sin(t * 1.8 + p.angle) * 0.00012;
        p.angle += p.spin;
        if (p.nx > 0.72 || p.ny > 1.02) {
          p.nx = Math.random() * 0.16;
          p.ny = Math.random() < 0.5 ? Math.random() * 0.14 : 0.72 + Math.random() * 0.25;
        }
        const px = rect.x + p.nx * rect.w;
        const py = rect.y + p.ny * rect.h;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animFrameId = requestAnimationFrame(draw);
    }

    animFrameId = requestAnimationFrame(draw);
  }

  Object.assign(R, { initLoginEffects });
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
