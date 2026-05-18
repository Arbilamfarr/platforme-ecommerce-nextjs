import React from "react";

interface Category {
  id: number;
  name: string;
  icon: JSX.Element;
  isSelected: boolean;
}

const PhoneIcon = () => <span>📱</span>; // Remplacez par votre icône
const ComputerIcon = () => <span>💻</span>; // Remplacez par votre icône
const SmartWatchIcon = () => <span>⌚</span>; // Remplacez par votre icône
const CameraIcon = () => <span>📷</span>; // Remplacez par votre icône
const HeadphonesIcon = () => <span>🎧</span>; // Remplacez par votre icône
const GamingIcon = () => <span>🎮</span>; // Remplacez par votre icône

const categories: Category[] = [
  { id: 1, name: "Phones", icon: <PhoneIcon />, isSelected: false },
  { id: 2, name: "Computers", icon: <ComputerIcon />, isSelected: false },
  { id: 3, name: "SmartWatch", icon: <SmartWatchIcon />, isSelected: false },
  { id: 4, name: "Camera", icon: <CameraIcon />, isSelected: true },
  { id: 5, name: "Headphones", icon: <HeadphonesIcon />, isSelected: false },
  { id: 6, name: "Gaming", icon: <GamingIcon />, isSelected: false },
  { id: 7, name: "Camera", icon: <CameraIcon />, isSelected: true },
  { id: 8, name: "Headphones", icon: <HeadphonesIcon />, isSelected: false },
  { id: 9, name: "Gaming", icon: <GamingIcon />, isSelected: false },
];

const Categories: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold">Browse By Category</h2>
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex space-x-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`flex flex-col items-center justify-center p-4 min-w-[100px] border rounded-lg ${
                category.isSelected
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <div className="text-2xl mb-2">{category.icon}</div>
              <span className="text-sm">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
