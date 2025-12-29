import React from "react";
import Slider from "react-slick";
import useApi from "../Hooks/useApi";

export default function CategorySlider() {
  const { data } = useApi("categories");

  const settings = {
    infinite: true,
    autoplay: true,
    speed: 1000,
    slidesToScroll: 1,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 3000,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className="my-12">
      <Slider {...settings} className="category-slider">
        {data?.data?.data?.map((category) => (
          <div key={category._id} className="px-3 group cursor-pointer outline-none">
            <div className="relative overflow-hidden rounded-2xl aspect-square mb-3 shadow-md group-hover:shadow-xl transition-all duration-500 border border-gray-100 dark:border-gray-800">
              <img
                src={category.image}
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                alt={category.name}
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-main/10 transition-colors"></div>
            </div>
            <h5 className="text-center font-bold text-gray-700 dark:text-gray-200 group-hover:text-main transition-colors text-sm uppercase tracking-wide">
              {category.name}
            </h5>
          </div>
        ))}
      </Slider>
    </div>
  );
}

