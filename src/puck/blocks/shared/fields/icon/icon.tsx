type IconProps = {
  name: "arrow-right" | "arrow-left" | "external" | undefined;
};

export function Icon({ name }: IconProps) {
  switch (name) {
    case "arrow-right":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 5l7 7-7 7M5 12h14" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M11 19l-7-7 7-7M4 12h14" />
        </svg>
      );
    case "external":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7" />
        </svg>
      );
  }
}
