import React from "react";
import Product from "../Product/Product";
import Slider from "react-slick";

export default function RelatedProduct({ relatedproducts }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 3,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    appendDots: (dots) => (
      <div style={{ bottom: "-25px" }}>
        <ul style={{ margin: "0px" }}>{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="w-3 h-3 bg-gray-300 rounded-full hover:bg-green-500 transition-colors duration-300"></div>
    ),
    responsive: [
      {
        breakpoint: 1280, 
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1024, 
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640, 
        settings: {
              dots: false,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="my-10">
      <h1 className="text-3xl font-bold text-center mb-6">Related Products</h1>
      <Slider {...settings}>
        {relatedproducts?.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </Slider>
    </div>
  );
}
