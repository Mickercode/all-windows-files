// Logo shown on the Payload admin login screen.
// Larger lockup with mark + wordmark.

export function Logo() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        padding: "8px 0",
      }}
    >
      <img
        src="/logo/mark-navy-removebg-preview.png"
        alt="Handel Cores"
        width={48}
        height={48}
        style={{ height: 48, width: "auto" }}
      />
      <span
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontWeight: 500,
          letterSpacing: "0.08em",
          fontSize: 14,
          color: "#0A2463",
        }}
      >
        HANDEL CORES
      </span>
    </div>
  );
}
