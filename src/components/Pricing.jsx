import React from 'react';
import { pricing } from '../utils';
import { FaCheck } from 'react-icons/fa6';
import Button from './Button';
import { Element } from 'react-scroll';

const Pricing = () => {
  return (
    <Element name='pricing'>
      <section className='bg-white py-5 px-[17px] mb-5'>
        <div className='max-w-[800px] mx-auto px-[15px]'>
          <h1 className='text-center text-gray-950 pb-10 text-4xl'>Pricing</h1>
          <p className='text-center pb-8  text-[17px]'>
            Start free and scale while you grow. No hidden fees. Unlimited users
            for free.
          </p>

          <div className='md:flex items-center justify-center gap-8 '>
            {pricing.map(
              ({
                id,
                title,
                description,
                price,
                priceValue,
                provides,
                bgColor,
              }) => (
                <div
                  key={id}
                  className={`${
                    bgColor === 'light'
                      ? 'bg-gray-200 text-gray-900'
                      : 'bg-black text-white'
                  } py-7.5 px-5  rounded-xl mb-10`}>
                  <h2 className='text-[2.2rem] py-10'>{title}</h2>
                  <p className='pb-10'>{description}</p>
                  <p>
                    <strong className='text-[2.2rem] font-normal pr-1'>
                      {priceValue}
                    </strong>
                    {price}
                  </p>
                  <div className='border-b border-b-gray-400 py-2' />
                  {id === 2 ? (
                    <p className='pt-6'>Everything from the free plan plus:</p>
                  ) : (
                    ''
                  )}
                  <ul className='pt-6'>
                    {provides.map((provide, index) => (
                      <li key={index} className='flex items-start gap-4 pb-5'>
                        <FaCheck size={18} />
                        {provide}
                      </li>
                    ))}
                  </ul>

                  <Button text='Get Started' />
                </div>
              )
            )}
          </div>
          <p className='text-center'>
            All prices are in USD and charged per month with applicable taxes
            added at checkout.
          </p>
        </div>
      </section>
    </Element>
  );
};

export default Pricing;
