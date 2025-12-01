import "../styles/StickyCarts.css";

function StickyCart({ price }) {
  return (
    <div className="sticky-cart">
      <button>Add to Cart • ${price}</button>
    </div>
  );
}
export default StickyCart;
