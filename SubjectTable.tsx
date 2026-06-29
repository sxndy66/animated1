@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-base: #0A0A0F;
  --bg-surface: #12121A;
  --bg-elevated: #1A1A26;
  --border: #2A2A3D;
  --primary: #6C63FF;
  --accent: #00D4AA;
  --danger: #FF4757;
  --warning: #FFB347;
  --text-primary: #E8E8F0;
  --text-muted: #8A8AA0;
  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

* { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  color-scheme: dark;
}

body {
  min-height: 100vh;
  margin: 0;
  background:
    radial-gradient(circle at top left, rgba(108, 99, 255, 0.22), transparent 34rem),
    radial-gradient(circle at bottom right, rgba(0, 212, 170, 0.14), transparent 28rem),
    var(--bg-base);
  color: var(--text-primary);
  font-family: var(--font-body);
}

button, input, select, textarea { font: inherit; }
a { color: inherit; text-decoration: none; }

:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 3px;
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.001ms !important;
  }
}

@layer components {
  .card {
    background: rgba(18, 18, 26, 0.88);
    border: 1px solid var(--border);
    border-radius: 16px;
    box-shadow: 0 18px 70px rgba(0, 0, 0, 0.24);
    padding: 1.25rem;
    backdrop-filter: blur(18px);
  }
  .field {
    width: 100%;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: rgba(10, 10, 15, 0.84);
    color: var(--text-primary);
    padding: 0.8rem 0.95rem;
    outline: none;
    transition: border-color 160ms ease, box-shadow 160ms ease;
  }
  .field:focus {
    border-color: rgba(108, 99, 255, 0.78);
    box-shadow: 0 0 0 4px rgba(108, 99, 255, 0.12);
  }
  .btn-primary {
    border-radius: 14px;
    background: var(--primary);
    color: white;
    font-weight: 700;
    padding: 0.8rem 1rem;
    transition: transform 160ms ease, background 160ms ease, opacity 160ms ease;
  }
  .btn-primary:hover:not(:disabled) {
    background: #5A52D5;
    transform: translateY(-1px);
  }
  .btn-primary:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
  .btn-ghost {
    border-radius: 14px;
    border: 1px solid var(--border);
    background: rgba(26, 26, 38, 0.7);
    color: var(--text-primary);
    font-weight: 650;
    padding: 0.75rem 1rem;
    transition: border-color 160ms ease, color 160ms ease;
  }
  .btn-ghost:hover:not(:disabled) {
    border-color: rgba(108, 99, 255, 0.55);
    color: white;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: rgba(10, 10, 15, 0.72);
    color: var(--text-muted);
    font-size: 0.74rem;
    font-weight: 700;
    padding: 0.28rem 0.62rem;
  }
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
