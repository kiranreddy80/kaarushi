import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DeleteAccount from "./pages/DeleteAccount";
import Cart from "./pages/Cart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/delete" element={<DeleteAccount />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default App;
