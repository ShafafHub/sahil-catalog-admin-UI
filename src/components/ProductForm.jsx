import { useState, useEffect } from "react";

function ProductForm({ addProduct, updateProduct, editingProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.category) {
      alert("All fields required");
      return;
    }

    if (editingProduct) {
      updateProduct({ ...form, price: Number(form.price) });
    } else {
      addProduct({ ...form, price: Number(form.price) });
    }

    setForm({ name: "", price: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />

      <button type="submit">{editingProduct ? "Update" : "Add"}</button>
    </form>
  );
}

export default ProductForm;
