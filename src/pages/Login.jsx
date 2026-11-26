import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../features/auth/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Demo login for protected checkout workflow
    dispatch(
      login({
        user: { email },
        token: "demo-token",
      })
    );

    navigate("/checkout");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-primary text-center mb-6">
          Login
        </h1>

        <label className="block font-medium mb-2">
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full border rounded-lg px-4 py-3 mb-4"
        />

        <label className="block font-medium mb-2">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full border rounded-lg px-4 py-3 mb-6"
        />

        <button
          type="submit"
          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-purple-800 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;