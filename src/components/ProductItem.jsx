function ProductItem({ product, deleteProduct, setEditingProduct }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>

      <div className="actions">
        <button onClick={() => setEditingProduct(product)}>Edit</button>

        <button className="delete" onClick={() => deleteProduct(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
