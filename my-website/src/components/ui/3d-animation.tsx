import { useEffect, useRef } from 'react';

interface PoemAnimationProps {
  poemHTML: string;
  backgroundImageUrl: string;
  boyImageUrl?: string;
}

export const PoemAnimation = ({ poemHTML, backgroundImageUrl, boyImageUrl }: PoemAnimationProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function adjustContentSize() {
      if (contentRef.current) {
        const viewportWidth = window.innerWidth;
        const baseWidth = 1000;
        const scaleFactor = viewportWidth < baseWidth ? (viewportWidth / baseWidth) * 0.9 : 1;
        contentRef.current.style.transform = `scale(${scaleFactor})`;
      }
    }
    adjustContentSize();
    window.addEventListener("resize", adjustContentSize);
    return () => window.removeEventListener("resize", adjustContentSize);
  }, []);

  return (
    <header className="hero-section">
      <div className="container">
        <div
          ref={contentRef}
          className="content"
          style={{ display: 'block', width: '1000px', height: '562px' }}
        >
          <div className="container-full">
            <div className="animated hue"></div>
            <img className="backgroundImage" src={backgroundImageUrl} alt="background" onError={(e) => (e.currentTarget.style.display = 'none')} />
            {boyImageUrl && <img className="boyImage" src={boyImageUrl} alt="figures" onError={(e) => (e.currentTarget.style.display = 'none')} />}

            <div className="container">
              <div className="cube">
                <div className="face top"></div>
                <div className="face bottom"></div>
                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                <div className="face front"></div>
                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
              </div>
            </div>

            <div className="container-reflect">
              <div className="cube">
                <div className="face top"></div>
                <div className="face bottom"></div>
                <div className="face left text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                <div className="face right text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
                <div className="face front"></div>
                <div className="face back text" dangerouslySetInnerHTML={{ __html: poemHTML }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};