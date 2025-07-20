import { useEffect, useState } from "react";
import "./styles.css";

export default function LoadMoreData() {
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disabledBtn, setDisabledBtn] = useState(false);

  async function fetchProduct() {
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${
          count === 0 ? 0 : count * 20
        }`
      );
      const results = await response.json();

      if (results && results.products && results.products.length) {
        setProducts((prevProducts) => [...prevProducts, ...results.products]);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchProduct();
  }, [count]);

  useEffect(() => {
    if (products.length === 100) setDisabledBtn(!disabledBtn);
  }, [products]);

  if (loading) <div>data is loading</div>;
  return (
    <div className="load-more-container">
      <div className="product-container">
        {products && products.length
          ? products?.map((product) => (
              <div key={product.id} className="product">
                <img src={product.thumbnail} alt={product.title} />
                <p>{product.title}</p>
              </div>
            ))
          : null}
      </div>
      <div className="button-container">
        <button disabled={disabledBtn} onClick={() => setCount(count + 1)}>
          Load more products.
        </button>
        <p>{disabledBtn ? "You have reached out 100 products" : null}</p>
      </div>
    </div>
  );
}
