import { useState } from "react";
import { useAuth } from "./AuthContext";
import { FiLock, FiUser } from "react-icons/fi";

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) setError("Invalid credentials (Hint: deepak / 1234)");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border"
      >
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
           Star Wars Login
        </h2>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <div className="relative mb-4">
          <FiUser className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-white text-gray-800 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <div className="relative mb-6">
          <FiLock className="absolute left-3 top-3 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border bg-white text-gray-800 rounded-lg focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
