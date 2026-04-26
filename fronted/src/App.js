import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import CartPage from "./CartPage";
import LoginPage from "./LoginPage";
import OrdersPage from "./OrdersPage";
import ProfilePage from "./ProfilePage";
import AdminPage from "./AdminPage";
import ProductDetails from "./ProductDetails"
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item._id === product._id
    );

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

 return (
  <Routes>
    <Route
      path="/"
      element={
        <div className="app">
          <div className="navbar">
            <h1>ShopKart</h1>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Link to="/cart">
              Cart ({cart.length})
            </Link>
            <Link to="/orders">Orders</Link>
            <Link to="/login">Login</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/admin">Admin</Link>


          { localStorage.getItem("token")&&(
            <button onClick={()=>{
              localStorage.removeItem("token")
              window.location.href="/login"
            }}> Logout </button>
            )}


          </div>

          <div className="product-grid">
            {products
              .filter((item) =>
                item.name
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((item) => (

              <a href={`/product/${item._id}`} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",color:"inherit"}}
              key={item._id}>
              <div className="card" key={item._id}>
               <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  {/* CATEGORY */}
               <p style={{ color: "gray", fontSize: "14px" }}>
               {item.category}
              </p>

              {/* PRICE */}
              <h2 style={{ color: "#2874f0" }}>
               ₹{item.price}
              </h2>

            {/* BUTTON */}
           <button onClick={() => addToCart(item)}>
           Add to Cart
           </button>
          </div>
          </a>
              ))}
          </div>
        </div>
      }
    />

 <Route
  path="/cart"
  element={
    localStorage.getItem("token") ? (
      <CartPage
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        totalPrice={totalPrice}
      />
    ) : (
      <h2>Please login first</h2>
    )
  }
  />  
<Route path="/login" element={<LoginPage />} />
<Route path="/orders" element={<OrdersPage/>}/>
<Route path="/profile" element={<ProfilePage/>}/>
<Route path="/admin" element={<AdminPage/>} />
<Route path="/product/:id" element={<ProductDetails />} />

</Routes>
);
}

export default App;