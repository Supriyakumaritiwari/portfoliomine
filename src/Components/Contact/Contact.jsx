import React,{ useState} from 'react'
import './Contact.css'
// import React, { useState } from 'react';

import mail from './mail.png'
import phone from './phone.png'
import location from './location.png' 


const Contact = () => {
      const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "152fecf0-4125-4221-9376-7d6ce143b1ae");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      alert("Message send successfully!!!!")
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
             <h1>Let'<span className="highlight">s Connect</span></h1>  
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Say Hello!</h1>
                <p>Open for new projects and collaborations. Let’s build something amazing together</p>
                <div className="contact-details">
                    <div className="contact-detail">
                        <img src={mail} alt="" /> <p>91ethics@gmail.com</p>
                    </div>
                    <div className="contact-detail">
                        <img src={phone} alt="" /> <p>+919876543210</p>
                    </div>
                    <div className="contact-detail">
                        <img src={location} alt="" /> <p>Satna, Madhya Pradesh</p>
                    </div>
                </div>
            </div>
            <form onSubmit={onSubmit} className="contact-right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter Your name' name='name' />
                <label htmlFor="">Your Email</label>
                <input type="text" placeholder='Enter Your email' name='email' />
                <label htmlFor="">Drop Message</label>
                <textarea name="message" id="" rows="8" placeholder='Enter your message'></textarea>
                <button type='submit' className="contact-submit">Submit</button>
            </form>
        </div>







    </div>
  )
}

export default Contact