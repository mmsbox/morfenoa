import { useEffect, useRef } from "react";
import type { CSSProperties, FocusEvent, PointerEvent } from "react";
import WonderIcon from "./WonderIcon";
import type { WonderIconName } from "./WonderIcon";
import "./IconButton.css";

type IconButtonProps = {
  name: WonderIconName;
  label: string;
  size?: number;
  onClick?: () => void;
};

function IconButton({ name, label, size = 96, onClick }: IconButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  // 画面から消えたあとに、タイマーが残らないようにする
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function play() {
    const button = buttonRef.current;
    if (!button) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // クラスを外して付け直すと、動いている途中でも最初から動く
    button.classList.remove("wj-play");
    void button.offsetWidth;
    button.classList.add("wj-play");

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => button.classList.remove("wj-play"),
      960,
    );
  }

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse") play();
  }

  function handleFocus(event: FocusEvent<HTMLButtonElement>) {
    if (event.currentTarget.matches(":focus-visible")) play();
  }

  function handleClick() {
    play();
    onClick?.();
  }

  return (
    <button
      ref={buttonRef}
      className="icon-button"
      type="button"
      style={{ "--icon-size": `${size}px` } as CSSProperties}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      onClick={handleClick}
    >
      <WonderIcon name={name} size={size} />
      <span>{label}</span>
    </button>
  );
}

export default IconButton;
