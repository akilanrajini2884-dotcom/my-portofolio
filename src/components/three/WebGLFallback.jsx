import { cn } from '../../lib/cn.js'

/**
 * Pure CSS/SVG Crimson Obsidian fallback for non-WebGL, low-power,
 * context-lost, or prefers-reduced-motion devices.
 */
export function WebGLFallback({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative h-full w-full overflow-hidden bg-[var(--bg-primary)]',
        className
      )}
    >
      {/* Volumetric radial crimson backlight */}
      <div
        className="absolute top-[16%] right-[12%] h-[36rem] w-[36rem] rounded-full blur-[130px] animate-pulse"
        style={{
          background:
            'radial-gradient(circle, var(--radial-glow-primary) 0%, var(--radial-glow-secondary) 48%, transparent 75%)',
          animationDuration: '6s',
        }}
      />

      {/* Animated CSS 3D perspective square grid */}
      <div className="css-perspective-grid absolute inset-x-[-20%] bottom-[-8%] h-[62%]" />

      {/* Subtle metallic SVG orbital halo behind hero right side */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="absolute top-[14%] right-[4%] h-[380px] w-[380px] opacity-35"
      >
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="64"
          transform="rotate(-24 210 210)"
          stroke="var(--accent-primary-glow)"
          strokeWidth="1.4"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="145"
          ry="52"
          transform="rotate(28 210 210)"
          stroke="var(--accent-secondary)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle cx="210" cy="210" r="96" stroke="var(--glass-border-hover)" strokeWidth="1" />
        <circle cx="352" cy="146" r="4" fill="var(--accent-primary-glow)" />
        <circle cx="72" cy="272" r="3" fill="var(--accent-secondary)" />
      </svg>
    </div>
  )
}
