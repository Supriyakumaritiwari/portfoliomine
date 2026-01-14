import React from 'react'
import './Research.css'
import { FaFilePdf } from 'react-icons/fa'

// Use the external published PDF URL for both view and download
const pdfUrl = 'https://www.granthaalayahpublication.org/Arts-Journal/ShodhKosh/article/view/1896/1630'

const Research = () => {
  const isPlaceholder = !pdfUrl || pdfUrl === '#'
  return (
    <section id="research" className="research">
      <div className="research-container">
        <div className="research-header">
          <h2>Research <span className="accent">Work</span></h2>
          <p className="subtitle">My academic contribution through a published review paper.</p>
        </div>

        <div className="research-card">
          <div className="card-body">
            <div className="paper-icon"><FaFilePdf /></div>
            <div className="paper-content">
              <h3 className="paper-title">AI FOR SUSTAINABLE DEVELOPMENT: INNOVATION & APPLICATIONS</h3>
              <p className="paper-desc">Read and download my published review paper.</p>
            </div>
            <div className="paper-actions">
              <a
                className={`paper-btn ${isPlaceholder ? 'disabled' : ''}`}
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Paper
              </a>
              <a
                className={`paper-btn outline ${isPlaceholder ? 'disabled' : ''}`}
                href={pdfUrl}
                download
                rel="noopener noreferrer"
              >
                Download Paper
              </a>
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default Research
