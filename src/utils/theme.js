function hexToRgba(hex, alpha = 0.1) {
  if (!hex || typeof hex !== 'string') return `rgba(15, 118, 110, ${alpha})`;
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return `rgba(15, 118, 110, ${alpha})`;
  }

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function applyThemeColors(themeColors = {}) {
  const root = document.documentElement;
  const palette = {
    '--color-primary': themeColors.primary || '#0f766e',
    '--color-primary-hover': themeColors.primaryHover || themeColors.primary || '#0d5e58',
    '--color-primary-foreground': themeColors.primaryForeground || '#ffffff',
    '--color-primary-soft': hexToRgba(themeColors.primary || '#0f766e', 0.1),
    '--color-secondary': themeColors.secondary || '#fff7ed',
    '--color-accent': themeColors.accent || '#ea580c',
    '--color-accent-soft': hexToRgba(themeColors.accent || '#ea580c', 0.12),
    '--color-background': themeColors.background || '#fafaf9',
    '--color-surface': themeColors.surface || '#ffffff',
    '--color-text-primary': themeColors.textPrimary || '#1c1917',
    '--color-text-muted': themeColors.textMuted || '#57534e',
  };

  Object.entries(palette).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', palette['--color-primary']);
  }
}
