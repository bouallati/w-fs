// src/components/store/WishlistDrawer.jsx
import { X, Trash2, ShoppingCart } from "lucide-react";

export const WishlistDrawer = ({ items, onClose, onRemove, onMoveToCart }) => (
  <div className="fixed inset-0 z-110 flex justify-end">
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    />
    <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Wishlist</h2>
        <button onClick={onClose}>
          <X />
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 border-b pb-4 items-center">
            <img src={item.image} className="w-16 h-16 object-contain" />
            <div className="flex-1 text-sm font-medium">{item.title}</div>
            <button
              onClick={() => onMoveToCart(item)}
              className="text-blue-600"
            >
              <ShoppingCart size={20} />
            </button>
            <button onClick={() => onRemove(item.id)} className="text-red-500">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);
