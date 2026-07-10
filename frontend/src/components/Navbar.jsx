import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets';
import { NavLink, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItem } = useContext(ShopContext);
  const adminUrl = import.meta.env.VITE_ADMIN_URL;

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItem({})

  }

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to={'/'}><img src={assets.logo} className='w-36' alt="" /></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700 items-center'>

        <NavLink to='/' className='flex flex-col items-center gap-1'>
          <p>HOME</p>
          <hr className='w-2/4 border-none h-[1.5px]  bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
          <p>COLLECTION</p>
          <hr className='w-2/4 border-none h-[1.5px]  bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-[1.5px]  bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1'>
          <p>ABOUT</p>
          <hr className='w-2/4 border-none h-[1.5px]  bg-gray-700 hidden' />
        </NavLink>
        <button onClick={() => window.location.href = adminUrl} className="border border-gray-300 rounded-full px-5 py-1 text-sm hover:bg-gray-100 transition">
          Admin Panel
        </button>



      </ul>

      <div className='flex items-center gap-5'>
        <img src={assets.search_icon} className='w-5 cursor-pointer' alt="" onClick={() => { setShowSearch(true) }} />

        {/* ------Dropdown Menu */}

        <div className='group relative'>
          <img onClick={() => token ? null : navigate('/login')} src={assets.profile_icon} className='w-5 cursor-pointer' alt="" />
          {
            token &&
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-700'>
                <p className='cursor-pointer hover:text-black'>My Profile</p>
                <p onClick={() => navigate('/order')} className='cursor-pointer hover:text-black'>Orders</p>
                <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>

              </div>
            </div>
          }

        </div>
        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
          <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
        </Link>
        <img onClick={() => { setVisible(true) }} src={assets.menu_icon} className='w-5 block sm:hidden cursor-pointer' alt="" />

      </div>

      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
        {/* SideBar menu for small screen */}
        <div onClick={() => setVisible(false)} className='flex items-center gap-3 p-3'>
          <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
          <p className='cursor-pointer text-gray-600' >Back</p>
        </div>

        <div className='flex flex-col gap-0'>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to={'/'}>Home</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to={'/collection'}>Collection</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to={'/contact'}>Contact</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to={'/about'}>About</NavLink>
          <button onClick={() => { setVisible(false); window.location.href = adminUrl; }} className='py-2 pl-6 border text-left hover:bg-gray-100'>
            Admin Panel
          </button>
        </div>
      </div>



    </div>
  )
}

export default Navbar
