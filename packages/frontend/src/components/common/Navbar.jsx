import { ShoppingCart, Heart, Search, User, Menu } from "lucide-react";

const Navbar = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenMenu,
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50 gap-4">



      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMenu}
          className="md:hidden p-2 hover:bg-gray-100 rounded text-gray-700"
        >
          <Menu size={24} />
        </button>
        <div className="text-2xl font-bold italic tracking-tighter text-blue-600">
          MY_STORE
        </div>
      </div>


      <div className="hidden sm:flex flex-1 max-w-md relative">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 rounded-full py-2 px-10 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
      </div>


      <div className="flex items-center gap-3 sm:gap-6">

        <div className="relative cursor-pointer group" onClick={onOpenWishlist}>
          <Heart
            size={24}
            className="group-hover:text-red-500 transition-colors"
          />
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
              {wishlistCount}
            </span>
          )}
        </div>


        <div className="relative cursor-pointer group" onClick={onOpenCart}>
          <ShoppingCart
            size={24}
            className="group-hover:text-blue-500 transition-colors"
          />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center overflow-hidden border border-blue-100 cursor-pointer">
          <User size={20} className="text-blue-600" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
