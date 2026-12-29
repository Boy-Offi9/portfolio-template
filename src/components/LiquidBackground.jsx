export default function LiquidBackground() {
  return (
    <div
      aria-hidden="true"
      className="liquid-bg fixed inset-0 -z-10 overflow-hidden opacity-[var(--blob-opacity)] transition-opacity duration-500"
      style={{ filter: "url(#goo)" }}
    >
      <div
        className="blob animate-float-a"
        style={{
          width: "38vw",
          height: "38vw",
          top: "-6vh",
          left: "-8vw",
          background: "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)",
        }}
      />
      <div
        className="blob animate-float-b"
        style={{
          width: "32vw",
          height: "32vw",
          top: "30vh",
          right: "-6vw",
          background: "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)",
          filter: "hue-rotate(130deg)",
        }}
      />
      <div
        className="blob animate-float-c"
        style={{
          width: "26vw",
          height: "26vw",
          bottom: "-4vh",
          left: "24vw",
          background: "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)",
          filter: "hue-rotate(-110deg)",
        }}
      />
    </div>
  );
}
