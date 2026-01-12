import { useState } from "react";
import { Heart, ShoppingCart, Check } from "lucide-react";

export const ProductCard = ({ product, onAdd, onLike, isLiked }) => {
  // حالة محلية لتغيير شكل الزر عند الإضافة
  const [isAdded, setIsAdded] = useState(false);

  const handleAddClick = () => {
    onAdd(); // تنفيذ وظيفة الإضافة الأصلية للسلة
    setIsAdded(true); // تغيير حالة الزر

    // إعادة الزر لوضعه الطبيعي بعد 2 ثانية
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="group border p-4 rounded-2xl relative hover:shadow-xl transition-all duration-300 bg-white flex flex-col h-full">
      {/* زر الإعجاب (القلب) */}
      <button
        onClick={onLike}
        className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:scale-110 active:scale-90 transition-all z-10 border border-gray-100"
      >
        <Heart
          size={18}
          fill={isLiked ? "#ef4444" : "none"}
          className={isLiked ? "text-red-500" : "text-gray-400"}
        />
      </button>

      {/* صورة المنتج */}
      <div className="h-44 flex items-center justify-center overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* معلومات المنتج */}
      <div className="flex flex-col flex-1">
        <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 font-bold">
          {product.category}
        </span>
        <h3 className="font-semibold text-sm line-clamp-2 text-gray-800 mb-2 leading-tight">
          {product.title}
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-xl font-black text-blue-600">
            ${product.price}
          </span>

          {/* زر الإضافة التفاعلي */}
          <button
            onClick={handleAddClick}
            disabled={isAdded}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              isAdded
                ? "bg-green-100 text-green-600 ring-1 ring-green-200"
                : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-100"
            }`}
          >
            {isAdded ? (
              <>
                <Check size={14} strokeWidth={3} className="animate-fade-in" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// import { Heart } from "lucide-react";

// export const ProductCard = ({ product, onAdd, onLike, isLiked }) => (
//   <div className="group border p-4 rounded-xl relative hover:shadow-2xl transition-all bg-white">
//     {/* زر الإعجاب التفاعلي */}
//     <button
//       onClick={onLike}
//       className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform z-10"
//     >
//       <Heart
//         size={20}
//         // هنا السر: نغير اللون بناءً على حالة isLiked
//         fill={isLiked ? "#ef4444" : "none"}
//         className={isLiked ? "text-red-500" : "text-gray-400"}
//       />
//     </button>

//     <div className="h-40 flex items-center justify-center overflow-hidden">
//       <img
//         src={product.image}
//         alt={product.title}
//         className="h-full object-contain group-hover:scale-110 transition-transform duration-300"
//       />
//     </div>

//     <h3 className="mt-4 font-semibold text-sm h-10 line-clamp-2 text-gray-800">
//       {product.title}
//     </h3>

//     <div className="mt-4 flex items-center justify-between">
//       <span className="text-lg font-bold text-gray-900">${product.price}</span>
//       <button
//         onClick={onAdd}
//         className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
//       >
//         Add to Cart
//       </button>
//     </div>
//   </div>
// );

// import { Heart } from "lucide-react";

// export const ProductCard = ({ product, onAdd, onLike }) => (
//   <div className="group border p-4 rounded-xl relative hover:shadow-2xl transition-all bg-white">
//     <button
//       onClick={onLike}
//       className="absolute top-4 right-4 p-2 bg-white/80 rounded-full shadow-sm hover:text-red-500 transition"
//     >
//       <Heart size={20} />
//     </button>
//     <img
//       src={product.image}
//       alt={product.title}
//       className="h-40 mx-auto object-contain group-hover:scale-105 transition"
//     />
//     <h3 className="mt-4 font-semibold text-sm h-10 line-clamp-2">
//       {product.title}
//     </h3>
//     <div className="mt-4 flex items-center justify-between">
//       <span className="text-lg font-bold text-gray-900">${product.price}</span>
//       <button
//         onClick={onAdd}
//         className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
//       >
//         Add to Cart
//       </button>
//     </div>
//   </div>
// );

// export const ProductCard = ({ product }) => (
//   <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
//     <img
//       src={product.image}
//       alt={product.title}
//       className="h-48 mx-auto object-contain"
//     />
//     <h3 className="mt-2 font-bold line-clamp-1">{product.title}</h3>
//     <p className="text-blue-600 font-bold">${product.price}</p>
//     <button className="mt-3 w-full bg-black text-white py-2 rounded">
//       Add to Cart
//     </button>
//   </div>
// );
