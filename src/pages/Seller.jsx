import React, { useState, useEffect } from "react";
import axios from "axios";

export default function SellerDashboard() {
  const [products, setProducts] = useState([]); 
  const [form, setForm] = useState({
    seller_id: "",
    title: "",
    description: "",
    price: "",
    stock: "",
    sku: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const getId = (p) => p._id ?? p.id;
  const fetchProducts = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const res = await axios.get("http://localhost:4000/api/products");
      let data = res.data;

      if (!Array.isArray(data)) {
        if (Array.isArray(data.products)) data = data.products;
        else if (Array.isArray(data.data)) data = data.data; 
        else {
          const maybeArray = Object.values(data).filter((v) => Array.isArray(v))[0];
          if (Array.isArray(maybeArray)) data = maybeArray;
        }
      }

      if (!Array.isArray(data)) {
        console.error("Unexpected products response shape:", res.data);
        setFetchError("Unexpected response from server. See console for details.");
        setProducts([]);
      } else {
        setProducts(data);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      setFetchError(err.response?.data?.error || err.message || "Error fetching products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/products", form);
      const created = res.data?.product ?? res.data;
      setProducts((prev) => [...prev, created]);
      setForm({ seller_id: "", title: "", description: "", price: "", stock: "", sku: "" });
    } catch (err) {
      alert("Error adding product: " + (err.response?.data?.error || err.message));
      console.error(err);
    }
  };

  const handleEditProduct = (product) => {
    setEditingId(getId(product));
    setForm({
      seller_id: product.seller_id ?? product.sellerId ?? "",
      title: product.title ?? "",
      description: product.description ?? "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      sku: product.sku ?? "",
    });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    try {
      const res = await axios.put(`http://localhost:4000/api/products/${editingId}`, form);
      const updated = res.data?.product ?? res.data;
      setProducts((prev) => prev.map((p) => (getId(p) === editingId ? updated : p)));
      setEditingId(null);
      setForm({ seller_id: "", title: "", description: "", price: "", stock: "", sku: "" });
    } catch (err) {
      alert("Error updating product: " + (err.response?.data?.error || err.message));
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => getId(p) !== id));
    } catch (err) {
      alert("Error deleting product: " + (err.response?.data?.error || err.message));
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Seller Dashboard</h2>

      <form
        onSubmit={editingId ? handleUpdateProduct : handleAddProduct}
        className="bg-white p-6 rounded shadow mb-6 space-y-4"
      >
        <h3 className="text-xl font-semibold">{editingId ? "Update Product" : "Add Product"}</h3>

        <input
          type="number"
          name="seller_id"
          placeholder="Seller ID"
          value={form.seller_id}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="sku"
          placeholder="SKU"
          value={form.sku}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <div>
          <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded font-semibold mr-2">
            {editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ seller_id: "", title: "", description: "", price: "", stock: "", sku: "" });
              }}
              className="bg-gray-300 py-2 px-4 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>Loading products...</p>
      ) : fetchError ? (
        <div className="p-4 bg-red-100 text-red-700 rounded mb-4">
          <strong>Error:</strong> {fetchError}
        </div>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
              <th className="border p-2">SKU</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const id = getId(p);
              return (
                <tr key={id}>
                  <td className="border p-2">{id}</td>
                  <td className="border p-2">{p.title}</td>
                  <td className="border p-2">{p.description}</td>
                  <td className="border p-2">{p.price}</td>
                  <td className="border p-2">{p.stock}</td>
                  <td className="border p-2">{p.sku}</td>
                  <td className="border p-2 space-x-2">
                    <button onClick={() => handleEditProduct(p)} className="bg-yellow-500 text-white px-2 py-1 rounded">
                      Edit
                    </button>
                    <button onClick={() => handleDeleteProduct(id)} className="bg-red-600 text-white px-2 py-1 rounded">
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
