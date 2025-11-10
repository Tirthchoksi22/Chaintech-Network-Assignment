import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ setIsAuthenticated, setIsAdmin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const demoAccount = {
    email: "alice@example.com",
    password: "alice123"
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const adminEmail = 'tirthchoksi2204@gmail.com';
    const adminPassword = 'admin123';

    if (email === adminEmail && password === adminPassword) {
      setIsAuthenticated(true);
      setIsAdmin(true);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('isAdmin', 'true');
      setLoading(false);
      navigate('/admin');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const currentUser = users.find(user => user.email === email && user.password === password);

    if (currentUser) {
      setIsAuthenticated(true);
      setIsAdmin(false);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('isAdmin', 'false');
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      setLoading(false);
      navigate('/account');
    } else {
      setErrorMessage('Invalid email or password');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 sm:p-6 relative">
      {/* Login Form */}
      <form
        className="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-md space-y-6 border border-blue-100"
        onSubmit={handleLogin}
      >
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">Welcome Back</h2>
        <p className="text-center text-gray-500 text-sm mb-6">Sign in to your account</p>

        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-center p-3 rounded-lg mb-4">
            {errorMessage}
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 bg-white text-gray-800 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-white text-gray-800 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-20"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 px-4 text-blue-500 hover:text-blue-600 font-medium text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          disabled={loading}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 mr-3 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.963 7.963 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : (
            "Login"
          )}
        </button>

        <p className="text-center text-gray-600 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
            Register New Account
          </Link>
        </p>
      </form>

      {/* Quick Access Box: below form on small/medium screens, top-right on large screens */}
      <div className="bg-white text-gray-700 p-5 rounded-xl shadow-lg max-w-xs mt-6 lg:absolute lg:top-10 lg:right-10 lg:mt-0 border border-blue-100">
        <h3 className="text-blue-600 text-lg font-bold mb-3">Quick Access</h3>
        <p className="mb-3 text-sm text-gray-600">Use the following credentials:</p>
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <p className="font-semibold text-blue-700 mb-1">Admin Account:</p>
          <p className="text-sm">Email: <span className="text-blue-600 font-medium">tirthchoksi2204@gmail.com</span></p>
          <p className="text-sm">Password: <span className="text-blue-600 font-medium">admin123</span></p>
          <p className="text-xs text-gray-500 mt-2">Admin can edit or delete user accounts.</p>
        </div>
        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-700 mb-1">Demo Account:</p>
          <p className="text-sm">Email: <span className="text-blue-600 font-medium">{demoAccount.email}</span></p>
          <p className="text-sm">Password: <span className="text-blue-600 font-medium">{demoAccount.password}</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
