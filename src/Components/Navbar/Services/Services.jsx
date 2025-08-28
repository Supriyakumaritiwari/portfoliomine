import React from 'react';
import './Services.css';
import Services_Data from './services_data';
import White_arrow from './white_arrow.png';

const Services = () => {
  return (
    <div id='services' className='services'>
        <div className="services-title">
            <h1>My <span className="highlight">Services</span></h1>   
        </div>
        <div className="services-container">
            {Services_Data.map((service,index)=>{
                return <div key={index} className='services-format'>
                    <h3>{service.s_no}</h3>
                    <h2>{service.s_name}</h2>
                    <p>{service.s_desc}</p>
                    <div className='services-readmore'>
                        <p>Read more</p>
                        <img src={White_arrow} alt="helloooooooooo" className="arrow-icon" />
                    </div>

                </div>
            })}


        </div>

 


    </div>
  )
}

export default Services