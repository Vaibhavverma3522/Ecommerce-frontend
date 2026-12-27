import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Checkout from "./pages/Checkout";
import Navbar from "./components/Navbar";
import AuthProvider from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProductDetail from "./pages/ProductDetail";
import CartProvider from "./contexts/CartContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ThemeProvider>
          <div className="app">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/products/:id" element={<ProductDetail />} />
            </Routes>
          </div>
        </ThemeProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
