import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header({ toggle }) {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/register");
  };

  return (
    <div className='fixed top-0 left-0 flex items-center justify-between w-full h-20 bg-blue-950 text-white'>
      <div className='flex ml-15'>
        <button onClick={toggle} className='mr-4'>
          <i className="fa-solid fa-list"></i>
        </button>
        <h1 className='mr-4'>MYAPP</h1>
      </div>

      <div className='flex mr-35 gap-16'>
        {isLoggedIn ? (
          <button
            onClick={logout}
            className='px-7 py-1 rounded-4xl bg-black cursor-pointer'
          >
            Logout
          </button>
        ) : (
          <Link to="/login">
            <button className='px-7 py-1 rounded-4xl bg-black cursor-pointer'>
              Login
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Header;
