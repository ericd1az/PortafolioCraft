function PixelButton({ children, className = '', disabled = false, onClick }) {
  return (
    <button
      className={`pixel-button ${className}`}
      disabled={disabled}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default PixelButton
