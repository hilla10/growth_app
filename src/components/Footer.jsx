import React from 'react';
import Button from './Button';
import logo from '../assets/images/logo-white.png';
import { FaLinkedin, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className='py-10 bg-black text-white'>
      <div className='container'>
        <a href='#home'>
          <img src={logo} alt='logo' className='max-w-[100%]' />
        </a>

        <div className='mt-5 md:flex text-center md:text-left md:justify-between items-center gap-5'>
          <div>
            <div className='bg-white  lg:max-w-[400px] rounded-2xl text-gray-950 p-5 mb-4'>
              <h4 className='font-bold text-[16px] pb-2'>
                Subscribe to Newsletter
              </h4>
              <p className='pb-5'>
                Subscribe now to receive tips on how to take your business to
                the next level.
              </p>
              <input
                type='email'
                placeholder='Enter Your Email'
                className='block w-full border border-gray-400 py-2 px-4 mb-5 text-[14px] rounded-lg'
              />
              <div className='w-full'>
                <Button text='Subscribe' />
              </div>
            </div>
            <div className='flex items-center gap-5 mt-5 md:justify-start justify-center mb-10'>
              <a href='#'>
                <FaLinkedin size={28} />
              </a>
              <a href='#'>
                <FaXTwitter size={28} />
              </a>
            </div>
          </div>

          <ul className='mb-10 '>
            <li className='pb-3 font-bold'>Company</li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>About Us</a>
            </li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>Our Process</a>
            </li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>Join Our Team</a>
            </li>
          </ul>
          <ul className='mb-10 '>
            <li className='pb-3 font-bold'>Resources</li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>News</a>
            </li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>Research</a>
            </li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>Recent Projects</a>
            </li>
          </ul>
          <ul className='mb-10 '>
            <li className='pb-3 font-bold'>Contact</li>
            <li className='pb-2.5 text-gray-400'>
              <a href='#'>hello@growthapp.com</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
