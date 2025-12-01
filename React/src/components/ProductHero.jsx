import "../styles/productHero.css";

 function ProductHero({ product }) {
  return (
    <div className="hero-container">
     <h1 className="hero-logo-text"> MoltonRox <span className="diamond">💎</span></h1>
      <h1 className="hero-title">{product.title}</h1>
      <h2 className="hero-price">${product.price}</h2>
    </div>
  );
}
export default ProductHero;
