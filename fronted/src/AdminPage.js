import React, { useState ,useEffect} from "react";

function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [products, setProducts] = useState([]);


 useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then((res) => res.json())
    .then((data) => setProducts(data))
    .catch((err) => console.log(err));
}, []);





  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result); // base64 image
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = async () => {
    if (!name || !price || !category || !image) {
      alert("All fields required!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            price,
            category,
            image,
            description: "New product"
          })
        }
      );

      const data = await response.json();

      alert("Product Added ✅");

      // reset form
      setName("");
      setPrice("");
      setCategory("");
      setImage("");
    } catch (error) {
      console.log(error);
    }
  };
const deleteProduct = async (id) => {
  const confirmDelete = window.confirm("Delete this product?");
  if (!confirmDelete) return;

  try {
    const res = await fetch(
      `http://localhost:5000/api/products/${id}`,
      {
        method: "DELETE"
      }
    );

    const data = await res.json();
    alert(data.message);

    setProducts(products.filter((p) => p._id !== id));
  } catch (error) {
    console.log(error);
  }
};


  return (
    <div className="cart-box">
      <h1>Admin Panel</h1>

      <input
        type="text"
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {/* CATEGORY DROPDOWN */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Mobile">Mobile</option>
        <option value="Laptop">Laptop</option>
        <option value="Shoes">Shoes</option>
        <option value="Clothing">Clothing</option>
      </select>

      {/* IMAGE UPLOAD */}
      <input type="file" onChange={handleImageUpload} />

      {/* PREVIEW */}
      {image && (
        <img
          src={image}
          alt="preview"
          style={{ width: "100px", marginTop: "10px" }}
        />
      )}

      <button onClick={handleAddProduct}>
        Add Product
      </button>

      <h2>All Products</h2>

{products.map((item) => (
  <div key={item._id} className="card">
    <img src={item.image} alt={item.name} />
    <h3>{item.name}</h3>
    <p>₹{item.price}</p>

    <button onClick={() => deleteProduct(item._id)}>
      Delete
    </button>
  </div>
))}
    </div>
  );
}

export default AdminPage;