import ProductItem from "./ProductItem";

function ProductList({ products, deleteProduct, setEditingProduct }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          deleteProduct={deleteProduct}
          setEditingProduct={setEditingProduct}
        />
      ))}
    </div>
  );
}

export default ProductList;
