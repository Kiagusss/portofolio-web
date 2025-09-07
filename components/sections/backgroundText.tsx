interface BackgroundTextProps {
  text: string;
  top: string;
  left?: string;
}

export default function BackgroundText({ text, top, left = "50%" }: BackgroundTextProps) {
  return (
    <div id="backgroundText"
      className="
        absolute text-[120px] md:text-[200px] font-medium font-rubik
        text-[#111019] z-[1] opacity-50 md:opacity-100
        transition-all duration-500 ease-in-out
        pointer-events-auto
        [--stroke:#35324d] hover:[--stroke:#ffffff]
      "
      style={{
        top,
        left,
        transform: "translateX(-50%)",
        WebkitTextStroke: "1px var(--stroke)",
      }}
    >
      {text}
    </div>
  );
}
