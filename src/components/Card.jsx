import tokens from '../../build/js/tokens';

export default function Card({ title, children }) {
  return (
    <div
      style={{
        backgroundColor: tokens.color.background.value,
        color: tokens.color.text.value,
        border: `1px solid ${tokens.color.secondary.value}`,
        borderRadius: "12px",
        padding: "16px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        fontFamily: tokens.font.familyBase.value
      }}
    >
      {title ? <h3 style={{ marginTop: 0, marginBottom: "8px" }}>{title}</h3> : null}
      <div>{children}</div>
    </div>
  );
}
