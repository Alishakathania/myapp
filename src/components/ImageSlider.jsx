import axios from "axios";
import React, { useEffect, useState } from "react";
import styled from "styled-components";

export default function ImageSlider() {
  const [images, setImages] = useState([]);
  const [slider, setSlider] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await axios.get("https://api.escuelajs.co/api/v1/products");
        console.log(res.data, "res");

        const imageUrls = res.data.map((item) => item.images[0]);
        setImages(imageUrls);
      } catch (error) {
        console.log(error, "error");
        setError("Invalid data");
      }
    };
    fetchImages();
  }, []);

  const prevImage = () => {
    setSlider((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setSlider((next) => (next === images.length - 1 ? 0 : next + 1));
  };

  console.log(images, "nn");

  return (
    <Root>
      <div className="slides_div">
        <button onClick={prevImage}>❮</button>
        <img
          className="slides_img"
          src={images[slider]}
          alt={`Slide ${slider}`}
          onError={(e) => (e.target.src = "https://placehold.co/700x350")}
        />

        <button onClick={nextImage}>❯</button>
      </div>
    </Root>
  );
}

const Root = styled.div`
  .slides_div {
    display: flex;
    padding: 20px;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  .slides_img {
    width: 700px;
    height: 350px;
    padding: 2px;
  }
`;
