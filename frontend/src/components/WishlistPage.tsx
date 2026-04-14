import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useWishlist } from "../context/WishlistContext";

function formatItemCount(count: number) {
  return `${count} item${count === 1 ? "" : "s"}`;
}

export default function WishlistPage() {
  const { darkMode } = useTheme();
  const { items, removeFromWishlist, clearWishlist } = useWishlist();

  return (
    <div
      className={`min-h-screen ${darkMode ? "bg-dark" : "bg-gray-100"} pt-20 pb-16 px-4 transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1
                className={`text-3xl font-bold ${darkMode ? "text-light" : "text-gray-800"} transition-colors duration-300`}
              >
                Wishlist
              </h1>
              <p
                className={`${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 transition-colors duration-300`}
              >
                {formatItemCount(items.length)} saved for later.
              </p>
            </div>

            <button
              type="button"
              onClick={clearWishlist}
              disabled={items.length === 0}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                items.length === 0
                  ? darkMode
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : darkMode
                    ? "bg-primary text-white hover:bg-accent"
                    : "bg-primary text-white hover:bg-accent"
              }`}
              aria-label="Clear wishlist"
            >
              Clear Wishlist
            </button>
          </div>

          {items.length === 0 ? (
            <section
              className={`rounded-2xl border px-6 py-16 text-center shadow-sm ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="mx-auto max-w-2xl">
                <h2
                  className={`text-2xl font-semibold ${darkMode ? "text-light" : "text-gray-800"} transition-colors duration-300`}
                >
                  Your wishlist is empty
                </h2>
                <p
                  className={`${darkMode ? "text-gray-400" : "text-gray-600"} mt-3 transition-colors duration-300`}
                >
                  Save products from the catalog to keep your favorite cat tech
                  within easy reach.
                </p>
                <Link
                  to="/products"
                  className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-medium text-white transition-colors hover:bg-accent"
                >
                  Browse Products
                </Link>
              </div>
            </section>
          ) : (
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => {
                const discountedPrice =
                  item.discount != null && item.discount > 0
                    ? item.price * (1 - item.discount)
                    : null;

                return (
                  <article
                    key={item.productId}
                    className={`overflow-hidden rounded-2xl shadow-lg transition-colors duration-300 ${
                      darkMode ? "bg-gray-800" : "bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-56 items-center justify-center ${
                        darkMode
                          ? "bg-gradient-to-t from-gray-700 to-gray-800"
                          : "bg-gradient-to-t from-gray-100 to-white"
                      }`}
                    >
                      <img
                        src={`/${item.imgName}`}
                        alt={item.name}
                        className="h-full w-full object-contain p-4"
                      />
                    </div>

                    <div className="flex h-full flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2
                            className={`text-xl font-semibold ${darkMode ? "text-light" : "text-gray-800"} transition-colors duration-300`}
                          >
                            {item.name}
                          </h2>
                          <p
                            className={`${darkMode ? "text-gray-400" : "text-gray-600"} mt-3 transition-colors duration-300`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4">
                        <div>
                          {discountedPrice != null ? (
                            <>
                              <span className="mr-2 text-sm text-gray-500 line-through">
                                ${item.price.toFixed(2)}
                              </span>
                              <span className="text-xl font-bold text-primary">
                                ${discountedPrice.toFixed(2)}
                              </span>
                            </>
                          ) : (
                            <span className="text-xl font-bold text-primary">
                              ${item.price.toFixed(2)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromWishlist(item.productId)}
                          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            darkMode
                              ? "bg-gray-700 text-light hover:bg-primary hover:text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
                          }`}
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
