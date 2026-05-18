import React from "react";
import CardProduct from "../card/CardProduct";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  image: string;
  rating: number;
  price: number;
  discount: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "HAVIT HV-G82 Gamepad",
    image: "/images/products/apple-watch.png",
    rating: 4.8,
    price: 120,
    discount: 20,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/images/products/apple-watch.png",
    rating: 4.5,
    price: 200,
    discount: 25,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/images/products/apple-watch.png",
    rating: 4.6,
    price: 300,
    discount: 30,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.7,
    price: 375,
    discount: 15,
  },
  {
    id: 5,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.9,
    price: 450,
    discount: 10,
  },
  {
    id: 6,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.7,
    price: 375,
    discount: 15,
  },
  {
    id: 7,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.9,
    price: 450,
    discount: 10,
  },
  {
    id: 8,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.7,
    price: 375,
    discount: 15,
  },
  {
    id: 9,
    name: "S-Series Comfort Chair",
    image: "/images/products/apple-watch.png",
    rating: 4.9,
    price: 450,
    discount: 10,
  },
];

const FlashSales: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Today&apos;s Flash Sales</h2>
        <div className=" flex flex-row justify-between ">
          <div className="left-2 my-auto p-1  rounded-full bg-slate-100">
            <ArrowLeft color="#bdbdbd" />
          </div>
          <div className="flex justify-center mt-2 space-x-2">
            <div className="bg-red-500 text-white rounded px-3 py-1">
              03 <span className="text-xs">Days</span>
            </div>
            <div className="bg-red-500 text-white rounded px-3 py-1">
              23 <span className="text-xs">Hours</span>
            </div>
            <div className="bg-red-500 text-white rounded px-3 py-1">
              19 <span className="text-xs">Minutes</span>
            </div>
            <div className="bg-red-500 text-white rounded px-3 py-1">
              56 <span className="text-xs">Seconds</span>
            </div>
          </div>
          <div className="right-2 my-auto p-1 rounded-full bg-slate-100">
            <ArrowRight color="#bdbdbd" />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto mt-6 no-scrollbar">
        <div className="flex space-x-4">
          {products.map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      </div>
      <div className="text-center mt-6">
        <button className="bg-red-500 text-white px-6 py-2 rounded">
          View all Products
        </button>
      </div>
    </div>
  );
};

export default FlashSales;
