import "../styles/FAQ.css";

 function FAQ({ faqs }) {
  return (
    <div className="faq-section">
      <h2>FAQs</h2>

      {faqs.map((faq, index) => (
        <div key={index} className="faq-item">
          <button className="faq-question">{faq.q}</button>
          <p className="faq-answer">{faq.a}</p>
        </div>
      ))}
    </div>
  );
}
export default FAQ;