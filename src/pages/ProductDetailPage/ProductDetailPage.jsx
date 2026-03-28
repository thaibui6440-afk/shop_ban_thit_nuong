import ProductDetailComponent from "../../components/ProductDetailComponent/ProductDetailComponent";

function ProductDetailPage() {
  return (
    <div
      style={{
        width: "100%",
        background: "var(--color-container)",
        height: "auto",
        display: "flex",
        justifyContent: "center",
        padding: "10px 0",
      }}
    >
      <ProductDetailComponent></ProductDetailComponent>
    </div>
  );
}

export default ProductDetailPage;
