import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "../assets/VibeStore_Logo.png";
import {
  faShoppingCart,
  faBell,
  faUser,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearAllNotifications } from "../lib/reducer/notificationSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const cartCount = useSelector((state) => state.cart.items.length);
  const { list, unreadCount } = useSelector((state) => state.notifications);
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90">
            <div className="h-10 w-10 rounded-lg overflow-hidden bg-white">
              <img
                src={logo}
                alt="Logo"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <span className="text-2xl text-white font-black uppercase italic tracking-tighter">
              VibeStore
            </span>
          </Link>
          <Link
            to="/"
            className="text-sm font-bold text-white hover:text-blue-400 transition-colors hidden sm:block"
          >
            Home
          </Link>
          <div className="flex items-center gap-5">
            <div className="relative group py-4">
              {" "}
              <button className="relative p-2 hover:bg-slate-800 rounded-full transition-all outline-none">
                <FontAwesomeIcon icon={faBell} className="text-xl" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-900">
                    {unreadCount}
                  </span>
                )}
              </button>
              <div className="absolute right-0 top-full w-80 bg-white text-slate-900 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-200 overflow-hidden z-[100]">
                <div className="bg-slate-50 px-4 py-4 border-b border-slate-100 flex justify-between items-center">
                  <span className="font-black text-[11px] uppercase tracking-widest text-slate-400">
                    Recent Notifications
                  </span>
                  {list.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(clearAllNotifications());
                      }}
                      className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors flex items-center gap-2 border border-red-100"
                    >
                      <FontAwesomeIcon icon={faTrashCan} />
                      Clear All
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {list.length === 0 ? (
                    <div className="p-10 text-center">
                      <p className="text-slate-400 text-xs font-medium italic">
                        No notifications yet.
                      </p>
                    </div>
                  ) : (
                    list.map((msg, i) => (
                      <div
                        key={i}
                        className="px-5 py-4 border-b border-slate-50 hover:bg-slate-50 transition-colors"
                      >
                        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                          <span className="text-blue-500 mr-2">●</span> {msg}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <Link
              to="/cart"
              className="relative p-2 hover:bg-slate-800 rounded-full transition-all"
            >
              <FontAwesomeIcon icon={faShoppingCart} className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-blue-500 text-[10px] text-white font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-900">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/login" className="ml-2 pl-4 border-l border-slate-700">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isAuthenticated
                    ? "border-green-500 bg-green-50"
                    : "border-slate-600"
                }`}
              >
                <FontAwesomeIcon
                  icon={faUser}
                  className={
                    isAuthenticated ? "text-green-600" : "text-slate-400"
                  }
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
