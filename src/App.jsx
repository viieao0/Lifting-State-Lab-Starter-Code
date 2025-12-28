import { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControls";
import CartSummary from "./components/CartSummary";
import ProductList from "./components/ProductList";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  const [cartCount, setCartCount] = useState(0);
  const addToCart = () => setCartCount(cartCount + 1);

  return (
    <div>
      <h1>Latabat Store</h1>

      {}
      <CounterDisplay count={count} />
      <CounterControls increment={increment} decrement={decrement} />

      {}
      <CartSummary cartCount={cartCount} />
      <ProductList addToCart={addToCart} />
    </div>
  );
}

export default App;
