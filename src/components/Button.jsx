import React from 'react';

const Button = ({ text }) => {
  return (
    <button className='py-3 px-4 text-[16px] font-bold text-white bg-blue-600 rounded-lg cursor-pointer hover:opacity-90 '>
      {text}
    </button>
  );
};

export default Button;
