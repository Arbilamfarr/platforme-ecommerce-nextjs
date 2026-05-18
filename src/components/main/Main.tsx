import React from "react";
import Carousel from "./Carousel";
import SideMenu from "../menu/SideMenu";
import FlashSales from "../products/FlashSales";
import Categories from "../categories/Categories";
import BestSellingProducts from "../products/BestSellingProducts";
import Advertisement from "../advertisement/Advertisment";
import StatsProduct from "../stats/StatsProduct";

function Main() {
  return (
    <div className="">
      <div className=" mt-2 flex flex-1">
        <SideMenu />
        <div className="flex-1 p-4">
          <Carousel />
        </div>
      </div>
      <div className=" px-20 mt-5 flex flex-col">
        <div className=" p-4">
          <div className="py-8 border-t-[1px] border-gray-400">
            <FlashSales />
          </div>
          <div className="py-8 border-t-[1px] border-gray-400">
            <Categories />
          </div>
          <div className="py-8 border-t-[1px] border-gray-400">
            <BestSellingProducts />
          </div>
          <div className="py-8 border-t-[1px] border-gray-400">
            <Advertisement />
          </div>
          <div className="py-8 border-t-[1px] border-gray-400">
            <StatsProduct />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
