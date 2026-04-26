import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

function ProductDetails() {
  const navigate = useNavigate()
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item._id === id);
        setProduct(found);
      });
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
         <button
      onClick={() => navigate("/")}
      style={{
        marginBottom: "20px",
        padding: "8px 15px",
        background: "#2874f0",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      ← Back to Home
    </button>

      <img src={product.image} alt={product.name} width="300" />

      <h1>{product.name}</h1>
      <h2>₹{product.price}</h2>
      <p>{product.description}</p>
      <p><strong>Category:</strong> {product.category}</p>
    </div>
  );
}

export default ProductDetails;