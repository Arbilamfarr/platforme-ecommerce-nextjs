"use client";

import React from "react";
import { Carousel as ResponsiveCarousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Image from "next/image";

function Carousel() {
  console.log("Rendering Carousel");
  return (
    <div className="relative w-full min-h-[400px]">
      <ResponsiveCarousel
        showArrows={true}
        showStatus={false}
        showIndicators={true}
        infiniteLoop={true}
        useKeyboardArrows={true}
        autoPlay={true}
        stopOnHover={true}
        interval={5000}
        transitionTime={500}
        className="carousel-container"
      >
        <div className="h-[400px] overflow-hidden flex justify-center items-center">
          <Image
            src="/images/carousel/iphone.jpg"
            className="block  rounded-lg shadow-lg"
            alt="Cask"
            width={100}
            height={100}
            layout="responsive"
          />
        </div>
        <div className="h-[400px] overflow-hidden flex justify-center items-center">
          <Image
            src="/images/carousel/iphone.jpg"
            className="block  rounded-lg shadow-lg"
            alt="Carousel 2"
            width={100}
            height={100}
            layout="responsive"
          />
        </div>
        <div className="h-[400px] overflow-hidden flex justify-center items-center">
          <Image
            src="/images/carousel/iphone.jpg"
            className="block  rounded-lg shadow-lg"
            alt="Cask"
            width={100}
            height={100}
            layout="responsive"
          />
        </div>
        <div className="h-[400px] overflow-hidden flex justify-center items-center">
          <Image
            src="/images/carousel/iphone.jpg"
            className="block  rounded-lg shadow-lg"
            alt="Cask"
            width={100}
            height={100}
            layout="responsive"
          />
        </div>
        <div className="h-[400px] overflow-hidden flex justify-center items-center">
          <Image
            src="/images/carousel/iphone.jpg"
            className="block  rounded-lg shadow-lg"
            alt="Cask"
            width={100}
            height={100}
            layout="responsive"
          />
        </div>
      </ResponsiveCarousel>
    </div>
  );
}

export default Carousel;
