interface SpinnerProps {
  size?: number
  label?: string
}

const Spinner = ({ size = 32, label = 'جاري التحميل...' }: SpinnerProps) => (
  <div className="spinner-wrap" role="status" aria-label={label}>
    <div className="spinner" style={{ width: size, height: size }} aria-hidden="true" />
    <span className="spinner-label">{label}</span>
  </div>
)

export default Spinner
