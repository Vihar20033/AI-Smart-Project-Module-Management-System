import { useState } from "react";
import {api} from "../utils/api.js"; // Updated import
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const loginUser = async () => {
    try {
      const res = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert("Login failed ❌");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-xl w-[380px]">
        <h2 className="text-2xl font-bold mb-6">Login</h2>

        <input
          className="w-full p-2 rounded bg-gray-700 mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 rounded bg-gray-700 mb-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={loginUser}
          className="w-full bg-blue-600 p-2 rounded font-semibold"
        >
          Login
        </button>

        <p className="mt-4 text-sm">
          New user?{" "}
          <Link className="text-blue-400" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}