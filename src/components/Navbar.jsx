import React, { useEffect, useState } from 'react';
import logo from '../assets/images/logo.png';
import { FaUser } from 'react-icons/fa6';
import { TfiMenu } from 'react-icons/tfi';
import { RiCloseLargeFill } from 'react-icons/ri';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const windowResize = () => {
      window.innerWidth >= 768 && setOpenNav(false);
    };

    window.addEventListener('resize', windowResize);

    return () => window.removeEventListener('resize', windowResize);
  }, []);

  return (
    <nav className='py-3 fixed top-0 left-0 w-full bg-white shadow-md border-b border-b-blue-600'>
      <div className='container flex justify-between items-center '>
        <Link
          to='home'
          smooth={true}
          duration={500}
          offset={-130}
          className='cursor-pointer
        '>
          <img src={logo} alt='logo' className='max-w-[100%]' />
        </Link>

        <ul
          className={`md:flex items-center justify-center gap-8 md:static fixed top-0  md:pt-0 px-6 md:px-0 pt-18 w-62 md:w-auto shadow-sm h-full md:shadow-none transition-all duration-500 ease-in  ${
            openNav ? 'right-0 ' : '-right-[100%] '
          }`}>
          <li className='md:pb-0 pb-5'>
            <Link
              to='home'
              smooth={true}
              duration={500}
              offset={-130}
              className='font-[600] text-[20px] md:text-[17px] text-gray-900 hover:text-blue-600 transition-all duration-500 cursor-pointer'
              onClick={() => setOpenNav(false)}>
              Home
            </Link>
          </li>
          <li className='md:pb-0 pb-5'>
            <Link
              to='works'
              smooth={true}
              duration={500}
              offset={-70}
              className='font-[600] text-[20px] md:text-[17px] text-gray-900 hover:text-blue-600 transition-all duration-500 cursor-pointer'
              onClick={() => setOpenNav(false)}>
              Works
            </Link>
          </li>
          <li className='md:pb-0 pb-5'>
            <Link
              to='testimonials'
              smooth={true}
              duration={500}
              offset={-70}
              className='font-[600] text-[20px] md:text-[17px] text-gray-900 hover:text-blue-600 transition-all duration-500 cursor-pointer'
              onClick={() => setOpenNav(false)}>
              Testimonials
            </Link>
          </li>
          <li className='md:pb-0 pb-5'>
            <Link
              to='pricing'
              smooth={true}
              duration={500}
              offset={-70}
              className='font-[600] text-[20px] md:text-[17px] text-gray-900 hover:text-blue-600 transition-all duration-500 cursor-pointer'
              onClick={() => setOpenNav(false)}>
              Pricing
            </Link>
          </li>
          <li className='md:pb-0 pb-5'>
            <a
              href='#'
              className='py-3 px-8 bg-gray-200 rounded-md flex items-center justify-center gap-2 font-[600] text-[17px] text-gray-900 hover:text-blue-600 transition-all duration-500 w-[200px] md:w-auto'>
              <FaUser /> Login
            </a>
          </li>
        </ul>

        <div
          className='cursor-pointer md:hidden relative z-10'
          onClick={() => setOpenNav((prev) => !prev)}>
          {openNav ? <RiCloseLargeFill size={25} /> : <TfiMenu size={25} />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
