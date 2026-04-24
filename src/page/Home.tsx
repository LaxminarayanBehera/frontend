import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GlobalKeys from "../conf/global-keys";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem(GlobalKeys.TOKEN_KEY);
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem(GlobalKeys.TOKEN_KEY);
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-amber-400">
      <h1 className="text-3xl mb-4">Login Successfully</h1>

      <button
        onClick={logout}
        className="px-5 py-2 bg-black hover:cursor-pointer text-white rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
