import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../api/api";


function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const data = await loginUser(email, password);

      // Store JWT token
      localStorage.setItem("token", data.token);

      // Go to Dashboard
      navigate("/dashboard");

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">

        <h1 className="text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-2 text-gray-500">
          Login to your JobTracker account
        </p>


        {/* Error */}

        {error && (

          <div className="mt-5 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >


          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="mb-1 block font-medium"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="you@example.com"
              className="w-full rounded-lg border p-3"
              required
            />

          </div>


          {/* Password */}

          <div>

            <label
              htmlFor="password"
              className="mb-1 block font-medium"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter your password"
              className="w-full rounded-lg border p-3"
              required
            />

          </div>


          {/* Login button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black py-3 text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>


        {/* Register link */}

        <p className="mt-6 text-center text-sm text-gray-500">

          Don't have an account?{" "}

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="font-medium text-black hover:underline"
          >
            Register
          </button>

        </p>

      </div>

    </div>

  );
}


export default Login;