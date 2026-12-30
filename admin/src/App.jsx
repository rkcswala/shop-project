import "./App.css";

import Dashboard from "./pages/Dashboard";
import AddProduct from "./component/Addproduct";

import { Routes, Route } from "react-router-dom";
import EditProduct from "./component/Editproduct";
import Dash from "./pages/Dash";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Dash />}  />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/addproduct" element={<AddProduct />} />
      <Route path="/updateproduct/:id" element={<EditProduct/>} />
    </Routes>
  );
};

export default App;