import { site } from "../config/site.js";
import { getInitials, hueOffset, hasValue } from "../utils/placeholder.js";

function AvatarContent({ size }) {
  if (hasValue(site.avatar)) {
    return (
      <img
        src={site.avatar.trim()}
        alt={site.name}
        className="rounded-full object-cover w-full h-full"
      />
    );
  }

  const hue = hueOffset(site.name);

  return (
    <div
      className="rounded-full flex items-center justify-center w-full h-full"
      style={{
        background: `linear-gradient(135deg, rgb(var(--color-accent)) 0%, hsl(${hue} 55% 55%) 100%)`,
      }}
    >
      <span
        className="font-display font-semibold text-white/90 select-none"
        style={{ fontSize: size * 0.36 }}
      >
        {getInitials(site.name)}
      </span>
    </div>
  );
}

// Wraps the photo/placeholder in a slowly rotating conic-gradient ring — a
// static avatar sits on top of an animated background layer, so only the
// "stroke" appears to move, not the picture itself.
export default function Avatar({ size = 88, className = "" }) {
  const ringThickness = Math.max(2, Math.round(size * 0.035));
  const outer = size + ringThickness * 2;

  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: outer, height: outer }}>
      <div
        className="absolute inset-0 rounded-full animate-spin-slow"
        style={{
          background:
            "conic-gradient(from 0deg, rgb(var(--color-accent)), #22D3EE, #A855F7, rgb(var(--color-accent)))",
        }}
      />
      <div className="absolute rounded-full overflow-hidden" style={{ inset: ringThickness }}>
        <AvatarContent size={size} />
      </div>
    </div>
  );
}
