import { useMemo, useState } from "react";
import Navbar from "../components/common/Navbar";
import CartDrawer from "../components/store/CartDrawer";
import { ProductCard } from "../components/store/ProductCard";
import { WishlistDrawer } from "../components/store/WishlistDrawer";
import { useProducts } from "../features/useProducts";

const Store = () => {
  const { products, loading } = useProducts();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center font-bold">
        Loading Store...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        cartCount={cart.reduce((a, b) => a + b.qty, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="flex">
        <aside className="hidden md:block w-64 p-6 bg-white border-r h-[calc(100vh-80px)] sticky top-20">
          <h2 className="font-bold text-lg mb-4 text-gray-800">Categories</h2>
          <nav className="space-y-1">
            {[
              "All",
              "Electronics",
              "Jewelery",
              "Men's Clothing",
              "Women's Clothing",
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`block w-full text-left p-3 rounded-lg transition-colors ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-md"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <div className="mb-4 text-gray-500 text-sm">
            Showing {filteredProducts.length} products
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isLiked={wishlist.some((p) => p.id === product.id)}
                onAdd={() => addToCart(product)}
                onLike={() => toggleWishlist(product)}
              />
            ))}
          </div>
        </main>
      </div>

      {isCartOpen && (
        <CartDrawer
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
        />
      )}

      {isWishlistOpen && (
        <WishlistDrawer
          items={wishlist}
          onClose={() => setIsWishlistOpen(false)}
          onRemove={(id) =>
            setWishlist((prev) => prev.filter((p) => p.id !== id))
          }
          onMoveToCart={(product) => {
            addToCart(product);
            setIsWishlistOpen(false);
            setIsCartOpen(true);
          }}
        />
      )}

      {isMenuOpen && (
        <div className="fixed inset-0 z-100 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="relative w-64 bg-white h-full p-6 shadow-xl animate-slide-in-left">
            <h2 className="font-bold text-xl mb-6">Categories</h2>
            <nav className="space-y-2">
              {[
                "All",
                "Electronics",
                "Jewelery",
                "Men's Clothing",
                "Women's Clothing",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left p-3 rounded-lg ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}


    </div>
  );
};

export default Store;

/*
 {isMenuOpen && (
        <div className="fixed inset-0 z-100 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="relative w-64 bg-white h-full p-6">
            <h2 className="font-bold text-xl mb-6">Categories</h2>
          </div>
        </div>
      )}
*/
