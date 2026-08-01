function BackButton({ children = "← 返回", onClick }) {
  return (
    <button type="button" className="back-button" onClick={onClick}>
      {children}
    </button>
  );
}

export default BackButton;
