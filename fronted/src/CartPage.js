import React from "react";

function CartPage({ cart, increaseQuantity, decreaseQuantity, totalPrice }) {

const handleCheckout = async () => {
     if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

    try {
      const userId = "123"; // temporary 123

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userId,
            items: cart,
            totalAmount: totalPrice
          })
        }
      );

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePayment = async ()=>{
    alert("Payment Successful")

    await handleCheckout()
  };
  
 

  return (
    <div className="cart-box">
      <h1>Cart Page</h1>

      <h2>Total: ₹{totalPrice}</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
           <p>{item.name}</p>

     <div>
      <button onClick={() => decreaseQuantity(item._id)}>-</button>
      <span>{item.quantity}</span>
       <button onClick={() => increaseQuantity(item._id)}>+</button>
     </div>

     <p>₹{item.price * item.quantity}</p>
</div>
      ))}
        <button onClick={handlePayment}>
      Pay Now
        </button>
    </div>
  );
}

export default CartPage;