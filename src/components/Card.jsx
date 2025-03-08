import React from 'react';

const Card = ({ title, name, company }) => {
  return (
    <div className='bg-[linear-gradient(151deg,_rgba(255,255,255,1)_0%,_rgba(231,194,194,1)_25%,_rgba(225,196,227,1)_60%,_rgba(193,195,218,0.98)_95%)] text-gray-950 py-8 px-5 min-h-[280px] shadow-md rounded-lg'>
      <p>{title}</p>
      <h4 className='font-bold pt-[20px] text-[17px]'>{name}</h4>
      <p>{company}</p>
    </div>
  );
};

export default Card;
