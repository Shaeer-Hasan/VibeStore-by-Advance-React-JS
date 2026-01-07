import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBagShopping,
  faTrash,
  faPlus,
  faMinus,
} from "@fortawesome/free-solid-svg-icons";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "../lib/reducer/cartSlice";
import { addNotification } from "../lib/reducer/notificationSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);
  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const handleCheckout = () => {
    if (items.length > 0) {
      dispatch(clearCart());
      dispatch(
        addNotification("Checkout Successful! Your order is on the way.")
      );
    }
  };
  const handleDelete = (item) => {
    dispatch(removeFromCart(item.id));
    dispatch(
      addNotification(`Removed ${item.title.substring(0, 15)}... from cart`)
    );
  };
  return (
    <div className="w-full min-h-screen bg-slate-50 py-10 px-6 md:px-10">
      <div className="w-full mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-4 uppercase italic">
          <FontAwesomeIcon icon={faBagShopping} className="text-blue-600" />
          Shopping Bag
        </h1>
      </div>
      {items.length === 0 ? (
        <div className="w-full bg-white rounded-2xl p-20 text-center border border-slate-200 shadow-sm">
          <FontAwesomeIcon
            icon={faBagShopping}
            className="text-slate-200 text-6xl mb-4"
          />
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Your bag is empty
          </h2>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Shop
          </Link>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="w-full bg-white p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-6 shadow-sm"
              >
                <div className="h-24 w-24 flex-shrink-0 bg-slate-50 p-2 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-slate-800 font-bold text-lg leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-2">
                    {item.category}
                  </p>
                  <p className="text-blue-600 font-black text-2xl">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <button
                    onClick={() => dispatch(decrementQuantity(item.id))}
                    className="text-slate-500 hover:text-blue-600 transition-colors w-8 h-8 flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faMinus} size="sm" />
                  </button>
                  <span className="font-black text-slate-900 w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => dispatch(incrementQuantity(item.id))}
                    className="text-slate-500 hover:text-blue-600 transition-colors w-8 h-8 flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faPlus} size="sm" />
                  </button>
                </div>
                <button
                  onClick={() => handleDelete(item)}
                  className="text-slate-300 hover:text-red-500 transition-colors p-4"
                >
                  <FontAwesomeIcon icon={faTrash} size="lg" />
                </button>
              </div>
            ))}
          </div>
          <div className="w-full bg-slate-900 p-8 rounded-2xl text-white shadow-xl h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4 uppercase tracking-tighter">
              Summary
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Unique Products</span>
                <span>{items.length}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className="text-green-400 font-bold">FREE</span>
              </div>
              <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
                <span className="font-bold">Total</span>
                <span className="text-3xl font-black text-blue-400">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-900/20 uppercase tracking-widest"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
