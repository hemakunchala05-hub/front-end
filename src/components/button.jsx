export default function Button({ label, onClick, variant = 'primary' }) {
  return (
    <button onClick={onClick} className={`btn btn-${variant}`}>
      {label}
    </button>
  )
}