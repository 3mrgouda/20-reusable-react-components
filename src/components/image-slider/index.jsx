import { useEffect, useState } from "react";
import useSWR from "swr";
import { GoTriangleLeft, GoTriangleRight } from "react-icons/go";
import "./styles.css";

export default function ImageSlider({ url, page = 1, limit = 5 }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const fetcher = (...args) =>
    fetch(...args).then((response) => response.json());
  const {
    data: images,
    error,
    isLoading,
  } = useSWR(`${url}?page=${page}&limit=${limit}`, fetcher);

  function handlePrevious() {
    let prev = currentSlide === 0 ? images.length - 1 : currentSlide - 1;
    setCurrentSlide(prev);
  }
  function handleNext() {
    let next = currentSlide === images.length - 1 ? 0 : currentSlide + 1;
    setCurrentSlide(next);
  }

  if (error) return <div>error occured! {error}.</div>;
  if (isLoading) return <div>loading data! please wait...</div>;

  return (
    <div className="container">
      <GoTriangleLeft
        onClick={() => handlePrevious()}
        className="arrow arrow-left"
      />
      <GoTriangleRight
        onClick={() => handleNext()}
        className="arrow arrow-right"
      />

      <div className="circle-indicators">
        {images && images.length
          ? images.map((_, index) => (
              <button
                key={index}
                className={
                  currentSlide === index
                    ? "current-indicator"
                    : "current-indicator update-indicator"
                }
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))
          : null}
      </div>

      {images && images.length
        ? images.map((photo, index) => {
            return (
              <img
                key={index}
                src={photo.download_url}
                className="current-img"
                width="500px"
                height="300px"
                id={photo.id}
                alt={photo.author}
                loading="lazy"
                hidden={currentSlide === index ? false : true}
              />
            );
          })
        : null}
    </div>
  );
}
