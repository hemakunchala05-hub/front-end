import Button from './components/button.jsx'
import './index.css'

export default function App() {
  return (
    <div>
      <h1>My First React component</h1>

      <Button
        label="Click Me"
        variant="primary"
        onClick={() => alert('Button clicked!')}
      />

      <div className="card">
        <span className="badge">Featured</span>
        <h2>Modern Card</h2>
        <p>This is a simple card with a badge.</p>
      </div>
    </div>
  )
}
