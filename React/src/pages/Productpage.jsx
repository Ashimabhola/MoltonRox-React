import { useEffect, useState } from "react";
import Announcement from "../components/Announcement";
import ProductHero from "../components/ProductHero";
import Highlights from "../components/Highlights";
import FAQ from "../components/FAQ";
import StickyCart from "../components/StickyCart";
import CustomSnippet from "../components/CustomSnippet";

export default function Productpage() {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/product")
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, []);

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h2>;
  }

  return (
    <>
      <Announcement />
      <ProductHero product={product} />
      <Highlights highlights={product.highlights} />
      <FAQ faqs={product.faqs} />
      <StickyCart price={product.price} />
      <CustomSnippet 
        title="Why Choose MoltonRox?"
        text="Because our jewelry is handcrafted, premium quality and made with love ❤️."
       />

    </>
  );
}
