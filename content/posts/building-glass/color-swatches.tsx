const swatches = ["fg-1", "fg-2", "fg-3", "fg-4", "fg-5"] as const;

export function ColorSwatches() {
  return (
    <figure className="media">
      <div className="media-frame">
        {swatches.map((name) => (
          <span
            key={name}
            className="swatch"
            style={{ ["--ink" as string]: `var(--${name})` }}
          >
            {name}
          </span>
        ))}
      </div>
      <figcaption>The five foreground tokens in the current theme.</figcaption>
    </figure>
  );
}
