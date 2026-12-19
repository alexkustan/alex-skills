// Used on the settings screens
export function Button({ children, kind = "primary" }: { children: string; kind?: "primary" | "secondary" }) {
  const style = kind === "primary"
    ? { background: "#2f5bea", color: "#ffffff", padding: "10px 18px", borderRadius: 6 }
    : { background: "#e8ecfb", color: "#2f5bea", padding: "9px 17px", borderRadius: 6 };
  return <button style={style}>{children}</button>;
}
