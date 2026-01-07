import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../lib/reducer/productSlice";
import { addToCart } from "../lib/reducer/cartSlice";
import { addNotification } from "../lib/reducer/notificationSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faSpinner } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(
      addNotification(`Added ${product.title.substring(0, 15)}... to cart`)
    );
  };

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-white">
        <FontAwesomeIcon
          icon={faSpinner}
          spin
          className="text-4xl text-blue-600"
        />
        <p className="mt-4 text-slate-500 font-bold uppercase tracking-widest text-xs">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white pb-20">
      <div className="w-full bg-slate-900 py-16 px-10 text-left border-b border-slate-800">
        <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic">
          Latest Arrivals
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          Premium products for your lifestyle.
        </p>
      </div>
      <div className="w-full px-6 py-10">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {items.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="w-full h-64 bg-slate-50 p-6 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-[10px] font-bold text-blue-600 uppercase mb-1">
                  {product.category}
                </span>
                <h2 className="text-slate-800 font-bold text-sm h-10 overflow-hidden line-clamp-2 mb-4">
                  {product.title}
                </h2>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-2xl font-black text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-slate-900 text-white w-10 h-10 rounded-lg hover:bg-blue-600 active:scale-90 transition-all flex items-center justify-center"
                    title="Add to Cart"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
