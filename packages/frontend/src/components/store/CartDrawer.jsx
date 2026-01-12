import { X, Plus, Minus, Trash2 } from "lucide-react";

// تأكد من التصدير بهذا الشكل إذا كنت تستخدم الأقواس في الاستدعاء
export const CartDrawer = ({ items, onClose, onUpdateQty, onRemove }) => {
  // حساب الإجمالي بأمان
  const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="fixed inset-0 z-100 flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer Content */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Shopping Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-20 text-gray-400">Your cart is empty</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 p-2 border-b animate-fade-in">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold line-clamp-1">{item.title}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border rounded-lg">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="px-2 py-1 hover:bg-gray-100">-</button>
                      <span className="px-3 font-medium">{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <span className="font-bold text-blue-600">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-600 self-start">🗑</button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Total Amount:</span>
            <span className="text-2xl font-black text-gray-900">${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-[0.98] transition">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
export default CartDrawer;
