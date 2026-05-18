import Image from "next/image";
import React from "react";

interface Product {
  id: number;
  name: string;
  image: string;
  rating: number;
  price: number;
  discount: number;
}

interface CardProductProps {
  product: Product;
}

const CardProduct: React.FC<CardProductProps> = ({ product }) => {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <svg
      key={index}
      className={`w-4 h-4 ${
        index < Math.floor(product.rating) ? "text-yellow-300" : "text-gray-300"
      }`}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 22 20"
    >
      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
    </svg>
  ));

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 min-w-[250px]">
      <div className="relative">
        <Image
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded "
          width={300}
          height={300}
        />
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-bl">
          -{product.discount}%
        </div>
      </div>
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <div className="flex items-center mt-2">
        <div className="flex items-center">{stars}</div>
        <span className="ml-2 text-gray-600">{product.rating}</span>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-bold text-gray-900">
          ${product.price}
        </span>
        <button className="bg-blue-500 text-white px-3 py-1 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CardProduct;
