"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";

const Advertisement: React.FC = () => {
  const calculateTimeLeft = () => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 5);
    targetDate.setHours(targetDate.getHours() + 23);
    targetDate.setMinutes(targetDate.getMinutes() + 59);
    targetDate.setSeconds(targetDate.getSeconds() + 35);

    const difference = +targetDate - +new Date();

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timerComponents: JSX.Element[] = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (timeLeft[interval as keyof typeof timeLeft] !== undefined) {
      timerComponents.push(
        <div className="bg-gray-200 flex flex-col justify-center rounded-full w-[80px] p-4 items-center">
          {" "}
          <h2 key={interval} className=" text-black">
            {timeLeft[interval as keyof typeof timeLeft]}
          </h2>
          <h6 className="text-gray-500 text-xs">{interval}</h6>
        </div>
      );
    }
  });

  return (
    <div className="rounded-md  bg-black text-white p-12">
      <h4 className="text-2xl mb-4 text-green-400">Categories</h4>
      <div className="grid grid-cols-2 gap-4">
        {/* Left side: Text */}
        <div className="flex flex-col justify-center ">
          <h1 className="text-6xl mb-6">Enhance Your</h1>
          <h1 className="text-6xl mb-6">Music Experience</h1>
          <div className=" flex flex-row justify-between text-2xl mb-6">
            {timerComponents.length ? (
              timerComponents
            ) : (
              <span>Time&apos;s up!</span>
            )}
          </div>
          <button className="bg-green-500 text-white px-4 py-2  rounded">
            Buy Now!
          </button>
        </div>
        {/* Right side: Image */}
        <div className="flex items-center justify-center">
          <div className="w-64 h-64 bg-gray-800 flex items-center justify-center mb-4">
            <Image
              src="/images/products/cask.jpg"
              alt="Portable Speaker"
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advertisement;
