import Image from "next/image";
import React from "react";

const products = [
  {
    name: "The north coat",
    originalPrice: 360,
    discountedPrice: 260,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
  {
    name: "Gucci duffle bag",
    originalPrice: 1160,
    discountedPrice: 960,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
  {
    name: "RGB liquid CPU Cooler",
    originalPrice: 170,
    discountedPrice: 160,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
  {
    name: "Small BookShelf",
    price: 360,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
  {
    name: "Small BookShelf",
    price: 360,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
  {
    name: "Small BookShelf",
    price: 360,
    rating: 4.5,
    reviews: 65,
    image: "/images/products/apple-watch.png",
  },
];

const BestSellingProducts: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Best Selling Products</h2>
        <button className="bg-red-500 text-white px-4 py-2 rounded">
          View All
        </button>
      </div>
      <div className="overflow-x-auto mt-6 no-scrollbar">
        <div className="flex space-x-4">
        {products.map((product, index) => (
          <div key={index} className="border p-4 rounded-lg shadow-lg min-w-[250px]">
            <Image
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover mb-4"
              width={200}
              height={200}
            />
            <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
            <div className="flex items-center mb-2">
              {product.discountedPrice ? (
                <>
                  <span className="text-red-500 text-xl font-bold mr-2">
                    ${product.discountedPrice}
                  </span>
                  <span className="line-through text-gray-500">
                    ${product.originalPrice}
                  </span>
                </>
              ) : (
                <span className="text-xl font-bold">${product.price}</span>
              )}
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500 mr-2">
                {product.rating} stars
              </span>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default BestSellingProducts;
