import tokens from '../../build/js/tokens';

export default function Button({ children }) {
  return (
    <button
      style={{
        backgroundColor: tokens.color.primary.value,
        color: tokens.color.background.value,
        padding: "12px 20px",
        borderRadius: "6px",
        border: "none",
        fontFamily: tokens.font.familyBase.value,
        fontSize: tokens.font.size.lg.value,
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
}
