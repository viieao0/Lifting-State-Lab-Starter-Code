// src/components/CounterControls.jsx
import "./counter.css";

function CounterControls({ increment, decrement }) {
  return (
    <div className="counter-controls">
      <button className="btn secondary" onClick={decrement}>−</button>
      <button className="btn primary" onClick={increment}>+</button>
    </div>
  );
}

export default CounterControls;
