import { useEffect } from "react";
import { useGame } from "../game/state";

/** Welcome letter shown every time the site opens. Image lives at public/letter.jpg. */
export function Letter() {
  const open = useGame((s) => s.letterOpen);
  const close = useGame((s) => s.closeLetter);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (["Enter", "Space", "Escape", "KeyE"].includes(e.code)) {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;
  return (
    <div className="letter-backdrop" onClick={close}>
      <div className="letter" onClick={(e) => e.stopPropagation()}>
        <img src="/letter.jpg" alt="A handwritten welcome letter from Jo" />
        <button className="letter-close" onClick={close}>
          Enter the park
        </button>
      </div>
    </div>
  );
}
