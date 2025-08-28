import React from 'react'
import './About.css'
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
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "80%" }} /></div>
                        <div className="about-skill"><p>Javascript</p><hr style={{ width: "50%" }} /></div>
                        <div className="about-skill"><p>ReactJS</p><hr style={{ width: "40%" }} /></div>
                        <div className="about-skill"><p>Python</p><hr style={{ width: "60%" }} /></div>
                        <div className="about-skill"><p>SQL</p><hr style={{ width: "70%" }} /></div>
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