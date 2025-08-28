import React from 'react'
import './Footer.css'
import { FaInstagram } from 'react-icons/fa'
import { FaGithub } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa'
import { FaEnvelope } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='footer'>
        <h2>"Learning, Living, and Leveling Up."</h2>
        <p>GetInTouch();</p>
        <div className="socialicons">
          <a href="http://instagram.com/the_supriya_tiwari01" target="_blank" rel="noopener noreferrer">
          <FaInstagram/>
          </a>

          <a href="https://github.com/supriyakumaritiwari" target="_blank" rel="noopener noreferrer">
          <FaGithub/></a>

          <a href="https://twitter.com/SupriyaTiwary13" target="_blank" rel="noopener noreferrer">
          <FaTwitter/></a>

          <a href="mailto:91ethics@gmail.com">
          <FaEnvelope/></a>
        </div>
        <div className="copyright">
          <p> © {new Date().getFullYear()} Supriya Kumari. All Rights Reserved.</p>
        </div>
    </div>
  )
}

export default Footer