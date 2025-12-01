import "../styles/Highlights.css";

function Highlights({ highlights }) {
  return (
    <div className="highlights-section">
      <h2>Product Highlights</h2>
      <ul>
        {highlights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default Highlights;