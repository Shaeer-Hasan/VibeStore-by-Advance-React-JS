import { useDispatch } from "react-redux";
import { login } from "../lib/reducer/authSlice";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStore, faUser } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login({ name: "User" }));
    navigate("/");
  };
  return (
    <div className="w-full h-screen bg-slate-900 flex items-center justify-center p-0 m-0">
      <div className="text-center text-white p-6">
        <FontAwesomeIcon
          icon={faStore}
          className="text-blue-500 text-6xl mb-4"
        />
        <h2 className="text-4xl font-bold mb-2">VibeStore</h2>
        <p className="text-slate-400 mb-8">Sign in to start shopping</p>

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-blue-700 transition flex items-center justify-center gap-3 mx-auto"
        >
          <FontAwesomeIcon icon={faUser} />
          Sign In as Guest
        </button>
      </div>
    </div>
  );
};

export default Login;
