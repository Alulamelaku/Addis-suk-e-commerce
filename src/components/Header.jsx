import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    setIsLoggedIn(!!token);

    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="bg-blue-100 shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to='/' className="text-xl font-bold">Addis Suk E-Shop</Link>

        <nav className="flex items-center space-x-4">

          <Link to="/" className="mr-4">Products</Link>

          {isLoggedIn && (
            <Link to="/cart" className="mr-4">Cart</Link>
          )}

          {/* 👇 Show Seller button only for sellers */}
          {user?.role === "seller" && (
            <Link
              to="/seller"
              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Seller
            </Link>
          )}

          {!isLoggedIn ? (
            <>
              <Link className="mr-4" to='/register'>Register</Link>
              <Link className="mr-4" to="/login">Login</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="mr-4 text-red-700 font-semibold">
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
