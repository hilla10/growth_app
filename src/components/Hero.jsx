import React from 'react';
import { FaLaptop } from 'react-icons/fa6';
import Button from './Button';
import { Element } from 'react-scroll';

const Hero = () => {
  return (
    <Element name='home'>
      <section className='mt-30 '>
        <div className='container bg-[url(./assets/images/hero-bg.png)] h-[550px] bg-no-repeat bg-center bg-contain'>
          <div className='w-[70%]'>
            <h1 className='text-[2.5rem] md:text-5xl font-[600] mxa-w-[668px] leading-[1.3]'>
              A powerful solution to grow your startup. Fast!
            </h1>
            <p className='w-[70%] my-5'>
              Organize, collaborate, and track progress seamlessly with our
              one-stop-shop startup growth tool.
            </p>
            <div className='flex items-center justify-start gap-5'>
              <Button text='Get Started' />
              <button className='flex gap-1 items-center justify-center py-3 px-4 text-[16px] font-bold text-gray-900 bg-gray-200 rounded-lg cursor-pointer hover:opacity-80'>
                <FaLaptop /> Book a Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Hero;
