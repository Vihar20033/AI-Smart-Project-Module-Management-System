import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {api} from "../utils/api"; // Updated import

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/register", form);

      // ✅ Save token if backend returns token
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data));
      }

      alert("✅ Registered Successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("❌ Register failed! (Check email already exists or backend issue)");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-gray-900 min-h-screen text-white">
      <h2 className="text-2xl font-bold mb-6">📝 Register</h2>

      <form
        onSubmit={registerUser}
        className="flex flex-col gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700"
        />

        <button className="p-3 bg-green-600 rounded cursor-pointer font-semibold">
          Register
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already have an account? <Link className="text-blue-400" to="/login">Login</Link>
      </p>
    </div>
  );
}