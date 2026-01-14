import React from 'react'
import './About.css'
import { FaCode, FaTools, FaLanguage, FaDatabase } from 'react-icons/fa'
// import prof from'../../assets/prof.png'
const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>Know <span className="highlight">About Me</span></h1>
                
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src="/image_about.png" alt="" style={{
                        width: "300px",         // Set your preferred width
                        height: "400px",         // Maintain aspect ratio
                        borderRadius: "10px",   // Optional: for rounded corners
                        objectFit: "cover"
                    }} />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>Hello! I'm Supriya Kumari, I'm Supriya Kumari, a  B.Tech CSE student passionate about web development using HTML, CSS, JavaScript, React.js, and SQL.</p>
                        <p>I've learned Python and C/C++, and I'm currently exploring Java and backend development to become a full-stack developer. </p>
                    </div>

                    {/* Skills as Cards */}
                    <div className="skills-grid">
                        <div className="skill-card">
                            <div className="skill-card-header">
                                <FaCode />
                                <h3>Frontend</h3>
                            </div>
                            <ul>
                                <li>React</li>
                                <li>HTML</li>
                                <li>CSS</li>
                                <li>JavaScript</li>
                            </ul>
                        </div>
                        <div className="skill-card">
                            <div className="skill-card-header">
                                <FaTools />
                                <h3>Tools</h3>
                            </div>
                            <ul>
                                <li>GitHub</li>
                                <li>Figma</li>
                                <li>VS Code</li>
                                <li>Canva</li>
                                <li>MS Office</li>
                            </ul>
                        </div>
                        <div className="skill-card">
                            <div className="skill-card-header">
                                <FaLanguage />
                                <h3>Languages</h3>
                            </div>
                            <ul>
                                <li>Python</li>
                                <li>C++</li>
                            </ul>
                        </div>
                        <div className="skill-card">
                            <div className="skill-card-header">
                                <FaDatabase />
                                <h3>Database</h3>
                            </div>
                            <ul>
                                <li>MySQL</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="about-achivements">
                <div className="about-achivement">
                    <h1>30+</h1>
                    <p>Tech & Skill Certificates</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>Academic Excellence</h1>
                    <p>Goverment Awards for top Performance</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>Event Leadership</h1>
                    <p>Led & Managed Multiple Technical Events and Workshops</p>
                </div>

            </div>

        </div>
    )
}

export default About