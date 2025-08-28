import React from 'react'
import './Certificates.css'
import './certificates_data.js'


const Certificates = () => {
  return (
    <div className='certificates'>
        <div className="certificates-title">
            <h1>My Certificates</h1>
        </div>
        <div className="certificates-container">
            {certificates_data.map((certificate,index)=> {
                return <img key={index} src={certificate.c_img} alt="" />
            })}
        </div>
    

    </div>
  )
}



export default Certificates;