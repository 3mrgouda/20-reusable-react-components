import { useRef } from "react";
import useFetch from "../use-fetch";
export default function ScrollToTopAndBottom() {
  const { data, error, pending } = useFetch(
    "https://dummyjson.com/products?limit=100",
    {}
  );
  const bottomRef = useRef(null);

  function handleScrollToTop() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }

  function handleScrollToBottom() {
    bottomRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }

  {
    pending ? <p>loading data..</p> : null;
  }
  {
    error ? <p>some error happened</p> : null;
  }
  return (
    <div>
      <h2>Scroll To top and bottom feature</h2>
      <h3>this is the top section </h3>
      <button onClick={handleScrollToBottom}>scroll to bottom</button>
      <ul style={{ listStyle: "none" }}>
        {data && data.products && data.products.length
          ? data.products.map((item) => {
              return <li>{item.title}</li>;
            })
          : null}
      </ul>
      <button onClick={handleScrollToTop}> scroll to top</button>
      <div ref={bottomRef}></div>
      <h3>This is the bottom of the page</h3>
    </div>
  );
}
