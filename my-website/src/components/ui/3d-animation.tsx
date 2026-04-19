import { useEffect, useRef } from 'react';

interface PoemAnimationProps {
  poemHTML: string;
  backgroundImageUrl: string;
  boyImageUrl?: string;
}

export const PoemAnimation = ({ poemHTML, backgroundImageUrl, boyImageUrl }: PoemAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const plainText = (poemHTML.replace(/<[^>]+>/g, '') + '          ').repeat(3);

    let animId: number;
    offsetRef.current = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const wallY = h * 0.52; // vertical center of LED wall
      const vanishX = w / 2;  // vanishing point = center of screen
      const vanishY = h * 0.38; // vanishing point height

      offsetRef.current -= 1.8;
      if (offsetRef.current < -w) offsetRef.current = 0;

      // We draw text along a horizontal line
      // but scale each character based on distance from vanishing point
      // Left side: text goes toward vanish (shrinks left to center)
      // Right side: text goes toward vanish (shrinks right to center)

      const totalChars = plainText.length;
      const charWidth = w / (totalChars * 0.15); // base spacing

      ctx.textBaseline = 'middle';

      for (let i = 0; i < totalChars * 4; i++) {
        const char = plainText[i % totalChars];

        // x position in screen space (scrolling)
        const rawX = (i * 18) + offsetRef.current;
        const x = ((rawX % (w * 2)) + w * 2) % (w * 2) - w * 0.5;

        if (x < -100 || x > w + 100) continue;

        // Distance from center (vanishing point)
        const distFromCenter = (x - vanishX) / vanishX; // -1 to 1
        const absDist = Math.abs(distFromCenter);

        // Scale: small at center (0), large at edges (1)
        const scale = 0.18 + absDist * 0.82;
        const fontSize = Math.round(14 + scale * 52);

        // Y position: text sits on the wall ledge line
        // Characters near edges sit slightly lower (following wall perspective)
        const yOffset = absDist * 8;
        const y = wallY + yOffset;

        // Alpha: bright at edges, dim at center
        const alpha = 0.12 + absDist * 0.88;

        ctx.font = `700 ${fontSize}px Arial, sans-serif`;
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, alpha)})`;
        ctx.fillText(char, x, y);
      }

      // Reflection pass
      ctx.save();
      for (let i = 0; i < totalChars * 4; i++) {
        const char = plainText[i % totalChars];
        const rawX = (i * 18) + offsetRef.current;
        const x = ((rawX % (w * 2)) + w * 2) % (w * 2) - w * 0.5;
        if (x < -100 || x > w + 100) continue;

        const distFromCenter = (x - vanishX) / vanishX;
        const absDist = Math.abs(distFromCenter);
        const scale = 0.18 + absDist * 0.82;
        const fontSize = Math.round(14 + scale * 52);
        const yOffset = absDist * 8;
        const y = wallY + yOffset;

        ctx.save();
        ctx.globalAlpha = 0.08 * absDist;
        ctx.translate(x, y + fontSize * 0.6);
        ctx.scale(1, -0.35);
        ctx.font = `700 ${fontSize}px Arial, sans-serif`;
        ctx.fillStyle = `rgba(255,255,255,1)`;
        ctx.fillText(char, 0, 0);
        ctx.restore();
      }
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [poemHTML]);

  return (
    <header className="hero-section">
      <div className="container-full">
        <div className="hue"></div>
        <img
          className="backgroundImage"
          src={backgroundImageUrl}
          alt="background"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
        {boyImageUrl && (
          <img
            className="boyImage"
            src={boyImageUrl}
            alt="figures"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        )}
        <canvas ref={canvasRef} className="text-canvas" />
      </div>
    </header>
  );
};