// src/components/CounterDisplay.jsx
import "./counter.css";

function CounterDisplay({ count }) {
  return (
    <div className="counter-display">
      <p className="counter-label">Current Count</p>
      <h2 className="counter-value">{count}</h2>
      <h3>Current Count: {count}</h3>
    </div>
  );
}

export default CounterDisplay;
