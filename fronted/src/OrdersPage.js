import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token")
    if(!token){
        navigate("/login")
        return 
    }
    fetch("http://localhost:5000/api/orders/123")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA",data)
        setOrders(data)})
      .catch((err) => console.log(err));
  }, []);
const deleteOrder = async (id) => {
  const confirmDelete = window.confirm("Delete this order?");

  if (!confirmDelete) return;

  try {
    const res = await fetch(
      `http://localhost:5000/api/orders/single/${id}`,
      {
        method: "DELETE"
      }
    );

    const data = await res.json();

    alert(data.message);

    // remove from UI
    setOrders(orders.filter((order) => order._id !== id));
  } catch (error) {
    console.log(error);
  }
};


  return (
  <div className="cart-box">
    <h1>My Orders</h1>

    {orders.length === 0 ? (
      <p>No orders found</p>
    ) : (
      orders.map((order) => (
        <div key={order._id} className="card">
  <h3>Total: ₹{order.totalAmount}</h3>

  {order.items.map((item) => (
    <p key={item._id}>
      {item.name} × {item.quantity}
    </p>
  ))}

  <button onClick={() => deleteOrder(order._id)}>
    Delete Order
  </button>
</div>
      ))
    )}
  </div>
);
}

export default OrdersPage;

