import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const cursorScaleRef = useRef(1);
  const targetScaleRef = useRef(1);
  const particlesRef = useRef([]);

  useEffect(() => {
    // Add custom cursor class to html only on desktop
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (isDesktop) {
      document.documentElement.classList.add('custom-cursor-active');
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      
      // Spawn movement particles
      if (Math.random() < 0.25) {
        spawnParticle(e.clientX, e.clientY);
      }
    };

    const spawnParticle = (x, y, type = null) => {
      const types = ['heart', 'star', 'bubble'];
      const pType = type || types[Math.floor(Math.random() * types.length)];
      particlesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.5 - 1.0, // slight upward float
        alpha: 1.0,
        size: Math.random() * 8 + 4,
        color: `hsl(${300 + Math.random() * 60}, 90%, 75%)`, // primary color range (pink/purple)
        type: pType,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.1
      });
    };

    const handleMouseClick = (e) => {
      // Trigger a bubble burst of particles on click
      for (let i = 0; i < 15; i++) {
        spawnParticle(e.clientX, e.clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleMouseClick);

    // Track clickable hover
    const addHoverListeners = () => {
      const clickables = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .timeline-card');
      clickables.forEach(item => {
        item.addEventListener('mouseenter', () => {
          targetScaleRef.current = 2.2;
        });
        item.addEventListener('mouseleave', () => {
          targetScaleRef.current = 1.0;
        });
      });
    };

    // Periodically re-bind to cover dynamic elements
    const hoverInterval = setInterval(addHoverListeners, 1000);

    // Double click easter egg check
    let lastClickTime = 0;
    const handleDoubleClick = (e) => {
      const now = Date.now();
      if (now - lastClickTime < 300) {
        // Double clicked! Trigger double click achievement particle storm
        for (let i = 0; i < 30; i++) {
          spawnParticle(e.clientX, e.clientY, 'heart');
        }
      }
      lastClickTime = now;
    };
    window.addEventListener('mousedown', handleDoubleClick);

    // Animation Loop
    let animId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lerp cursor position
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;

      // Lerp scale
      cursorScaleRef.current += (targetScaleRef.current - cursorScaleRef.current) * 0.2;

      // Draw particle trail
      particlesRef.current.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;
        p.angle += p.spin;

        if (p.alpha <= 0) {
          particlesRef.current.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.type === 'heart') {
          // Draw simple vector heart
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 4);
          ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size, -p.size / 4, -p.size, p.size / 4);
          ctx.bezierCurveTo(-p.size, p.size * 0.7, 0, p.size * 1.1, 0, p.size * 1.25);
          ctx.bezierCurveTo(0, p.size * 1.1, p.size, p.size * 0.7, p.size, p.size / 4);
          ctx.bezierCurveTo(p.size, -p.size / 4, p.size / 2, -p.size / 2, 0, -p.size / 4);
          ctx.closePath();
          ctx.fill();
        } else if (p.type === 'star') {
          // Draw star
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * p.size,
                       Math.sin((18 + i * 72) * Math.PI / 180) * p.size);
            ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (p.size/2),
                       Math.sin((54 + i * 72) * Math.PI / 180) * (p.size/2));
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Circle
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Draw Main Cursor Dot
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(168, 85, 247, 0.6)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 4 * cursorScaleRef.current, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw Outer Cursor Circle
      ctx.save();
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 16 * cursorScaleRef.current, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleMouseClick);
      window.removeEventListener('mousedown', handleDoubleClick);
      clearInterval(hoverInterval);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999] hidden md:block"
    />
  );
}
export default CustomCursor;
