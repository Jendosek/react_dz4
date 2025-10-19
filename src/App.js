import './App.css';
import ProductList from './components/ProductList';
import CartProvider from './context/CartContext';
import Cart from './components/Cart';

function App() {
  return (
    <div>
      <CartProvider>
        <h1>Мій магазин</h1>
        <ProductList />
        <Cart />
      </CartProvider>
    </div>
  );
}

export default App;
