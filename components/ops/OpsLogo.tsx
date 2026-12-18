/**
 * Il Localetto Rossi brand lockup for the operator console:
 * serif wordmark + tricolor bar + "A TASTE OF ITALY".
 * tone="dark" for the espresso sidebar, tone="light" for the login card.
 */
export function OpsLogo({
  tone = "dark",
  center = false,
}: {
  tone?: "dark" | "light";
  center?: boolean;
}) {
  const textColor = tone === "dark" ? "var(--color-ivory)" : "var(--color-espresso)";
  const tagColor = tone === "dark" ? "rgba(247,241,230,0.55)" : "var(--color-soft)";
  const nameSize = center ? 28 : 18;
  const flagWidth = center ? 172 : 148;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: center ? "center" : "flex-start",
        lineHeight: 1,
      }}
    >
      <span style={{ fontFamily: "var(--font-display)", fontSize: nameSize, color: textColor, lineHeight: 1 }}>
        Il Localetto Rossi
      </span>
      <span
        aria-hidden
        style={{ display: "flex", width: flagWidth, height: 5, marginTop: 7, borderRadius: 1, overflow: "hidden" }}
      >
        <span style={{ flex: 1, background: "#1a7a3a" }} />
        <span style={{ flex: 1, background: "#f2efe6" }} />
        <span style={{ flex: 1, background: "#c8372d" }} />
      </span>
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 8.5,
          fontWeight: 600,
          letterSpacing: "0.22em",
          color: tagColor,
          marginTop: 6,
        }}
      >
        A TASTE OF ITALY
      </span>
    </div>
  );
}
