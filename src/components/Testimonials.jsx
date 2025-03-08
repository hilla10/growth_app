import React from 'react';
import Button from './Button';
import Card from './Card';
import { Element } from 'react-scroll';

const Testimonials = () => {
  return (
    <Element name='testimonials'>
      <section className='bg-gray-950 py-5 mb-5'>
        <div className='container'>
          <h1 className='text-white text-[2.2rem] font-normal pb-5 text-center '>
            Don't just take our word for it, see the success stories from
            businesses just like yours.
          </h1>

          <div className='grid md:grid-cols-3 gap-7.5 mt-5'>
            <Card
              title=' “Our business has seen a significant increase in productivity since we
        started using the Growth app.”'
              name='Katherine Smith'
              company='Capodopera'
            />
            <Card
              title="“As a small business owner, it's important to have a tool that can help me keep track of everything. The Growth app has been a lifesaver for me, allowing me to manage my contacts, schedule appointments, and track progress all in one place..”"
              name='Johnathan Lee'
              company='Red Bolt'
            />
            <Card
              title="“The dashboards and reporting feature has provided valuable insights into our performance and helped us make data-driven decisions. It's a game changer for us.”"
              name='David Wilson'
              company='Slide'
            />
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Testimonials;
