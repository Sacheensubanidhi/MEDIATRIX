import { PoemAnimation } from "./components/ui/3d-animation";

const ANIMATION_DATA = {
  poemHTML: `YOUR <span> VISIONS</span> FORGED INTO REALITY.`,
  backgroundImageUrl: "https://i.ibb.co/q3XSxR9W/20250831-120144.jpg",
};

export default function App() {
  return (
    <PoemAnimation
      poemHTML={ANIMATION_DATA.poemHTML}
      backgroundImageUrl={ANIMATION_DATA.backgroundImageUrl}
    />
  );
}