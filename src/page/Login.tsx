/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { httpAPI } from "../conf/axios";
import GlobalKeys from "../conf/global-keys";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await httpAPI.post("/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem(GlobalKeys.TOKEN_KEY, res.data.token);
      console.log("login successfully");
      navigate("/home");
    } catch (err: any) {
      console.log(err.response?.data?.message);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex flex-col gap-4 items-center justify-center h-screen bg-amber-950">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-emerald-600 hover:cursor-pointer text-white p-2 rounded"
        >
          Login
        </button>
      </div>

      <p className="text-white font-semibold flex justify-center items-center text-base">
        New user ? Please click here to{" "}
        <span
          onClick={() => navigate("/register")}
          className="font-bold text-black bg-white px-3 mx-2 py-0.5 rounded-2xl cursor-pointer hover:bg-gray-200"
        >
          register
        </span>
      </p>
    </div>
  );
};

export default Login;
