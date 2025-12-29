import React from "react";
import Slider from "react-slick";
import mensHero from "../../assets/images/mens_hero.png";
import womensHero from "../../assets/images/womens_hero.png";
import elecImg from "../../assets/images/tech_banner.jpg";
import { Link } from "react-router-dom";

export default function MainSlider() {
  const settings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    autoplaySpeed: 5000,
    fade: true,
    pauseOnHover: false,
  };

  return (
    <div className="mx-auto">
      {/* Mobile layout */}
      <div className="flex flex-col md:hidden gap-4 px-2">
        <div className="w-full shadow-lg rounded-3xl overflow-hidden relative group">
          <Slider {...settings}>
            <div className="relative h-72">
              <img src={mensHero} className="h-full w-full object-cover" alt="Men's Fashion" />
              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-bold">Men's Collection</h3>
                <p className="text-gray-200 text-sm">Discover the latest trends</p>
              </div>
            </div>
            <div className="relative h-72">
              <img src={womensHero} className="h-full w-full object-cover" alt="Women's Fashion" />
              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-bold">Women's Fashion</h3>
                <p className="text-gray-200 text-sm">Elegant & Stylish</p>
              </div>
            </div>
          </Slider>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative rounded-2xl overflow-hidden h-40 group">
            <img src={womensHero} className="w-full h-full object-cover" alt="Women's Promo" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="text-white font-bold text-center">Women's<br />Fashion</span>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-40 group">
            <img src={elecImg} className="w-full h-full object-cover" alt="Electronics Promo" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="text-white font-bold text-center">Electronics<br />& Music</span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:flex gap-6 h-[500px]">
        {/* Main Slider (Men's) */}
        <div className="w-8/12 shadow-2xl rounded-[40px] overflow-hidden relative group border border-gray-100 dark:border-gray-800">
          <Slider {...settings} className="h-full">
            <div className="h-[500px] relative">
              <img src={mensHero} className="h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Men's Fashion" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent flex flex-col justify-center px-16">
                <span className="text-main font-bold uppercase tracking-widest mb-2 bg-white/10 backdrop-blur-md w-fit px-3 py-1 rounded-lg border border-white/20">New Arrivals</span>
                <h2 className="text-white text-6xl font-black mb-4 leading-tight">Men's<br />Fashion</h2>
                <p className="text-gray-200 text-lg mb-8 max-w-sm">Upgrade your wardrobe with our premium selection of men's clothing.</p>
                <Link to="/product" className="bg-white text-black px-8 py-3 rounded-full font-bold w-fit hover:bg-main hover:text-white transition-all shadow-lg shadow-white/10">Shop Now</Link>
              </div>
            </div>
            {/* Optional: we can add more slides here if needed, duplicating for effect or using other images */}
            <div className="h-[500px] relative">
              <img src={mensHero} className="h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Men's Fashion 2" />
              <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-transparent flex flex-col justify-center items-end px-16 text-right">
                <span className="text-yellow-400 font-bold uppercase tracking-widest mb-2 bg-black/30 backdrop-blur-md w-fit px-3 py-1 rounded-lg border border-yellow-400/30">Exclusive Deal</span>
                <h2 className="text-white text-6xl font-black mb-4 leading-tight">Premium<br />Quality</h2>
                <p className="text-gray-200 text-lg mb-8 max-w-sm">Crafted for comfort and designed for style.</p>
                <Link to="/product" className="bg-white text-black px-8 py-3 rounded-full font-bold w-fit hover:bg-main hover:text-white transition-all shadow-lg shadow-white/10">Explore</Link>
              </div>
            </div>
          </Slider>
        </div>

        {/* Side Banners */}
        <div className="w-4/12 flex flex-col gap-6">
          {/* Women's Section */}
          <div className="h-1/2 shadow-xl rounded-[35px] overflow-hidden relative group border border-gray-100 dark:border-gray-800">
            <img src={womensHero} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Women's Fashion" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-3xl font-bold mb-1">Women's<br />Trends</h3>
              <Link to="/product" className="text-gray-300 text-sm hover:text-main flex items-center gap-1 transition-colors">Shop Women <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>

          {/* Electronics Section */}
          <div className="h-1/2 shadow-xl rounded-[35px] overflow-hidden relative group border border-gray-100 dark:border-gray-800">
            <img src={elecImg} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Electronics" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white text-3xl font-bold mb-1">Tech &<br />Audio</h3>
              <Link to="/product" className="text-gray-300 text-sm hover:text-main flex items-center gap-1 transition-colors">Discover <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}