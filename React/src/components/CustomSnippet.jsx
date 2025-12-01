// src/components/CustomSnippet.jsx
import "../styles/customSnippet.css";

function CustomSnippet({ title, text }) {
  return (
    <div className="custom-snippet">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
export default CustomSnippet;
