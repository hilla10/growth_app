import React from 'react';
import videoImg from '../assets/images/video-preview.png';
import Button from './Button';
import { Element } from 'react-scroll';

const Works = () => {
  return (
    <Element name='works'>
      <section className='bg-black py-5'>
        <div className='max-w-[800px] mx-auto px-[15px]'>
          <h1 className='text-white text-[2.2rem] font-normal pb-5 text-center '>
            See How it works and get started in less than 2 minutes
          </h1>

          <div className='w-full flex items-center justify-center flex-col'>
            <a href='#' className='pb-8'>
              <img src={videoImg} alt='' />
            </a>

            <Button text='Get Started' />
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Works;
