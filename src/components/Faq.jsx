import React, { useRef, useState } from 'react';
import { faqs } from '../utils';
import { FaMinus, FaPlus } from 'react-icons/fa6';

const Faq = () => {
  const [accordion, setAccordion] = useState(null);

  const handleClick = (id) => {
    setAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <section className='bg-gray-200'>
      <div className='max-w-[800px] mx-auto px-3.5'>
        <h3 className='text-[2.2rem] py-8 text-center'>
          Frequently Asked Questions
        </h3>

        <ul className='cursor-pointer bg-gray-400 px-5 py-2 flex items-center  justify-center max-w-[400px] rounded-lg mx-auto mb-[30px]'>
          <li className='text-[17px] font-[600] text-white bg-blue-600 py-2 px-6 rounded-lg'>
            All
          </li>
          <li className='text-[17px] font-[600] py-3 px-6'>Getting Started</li>
          <li className='text-[17px] font-[600] py-2 px-6'>Pricing</li>
        </ul>

        <div>
          {faqs.map(({ id, question, answer }) => (
            <div key={id} className='border-b border-b-gray-400 py-6'>
              <button
                id={id}
                className='flex items-start font-bold cursor-pointer justify-between w-full'
                onClick={() => handleClick(id)}>
                <h4 className='font-bold pb-8 text-[1.1rem] max-w-[620px] text-left'>
                  {question}
                </h4>
                {accordion === id ? (
                  <FaMinus size={20} className='ml-7.5' />
                ) : (
                  <FaPlus size={20} className='ml-7.5' />
                )}
              </button>
              <div
                className={`max-h-0 overflow-hidden transition-all duration-500 ease-in ${
                  accordion === id ? 'max-h-[300px]' : 'max-h-0'
                }`}>
                <p className='pb-3 '>{answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
