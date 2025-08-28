import React from 'react'
import './MyWork.css'
import mywork_data from './mywork_data.js'
import white_arrow from './white_arrow.png' 
const MyWork = () => {
  return (
    <div id='work' className='mywork'>
        <div className="mywork-title">
            <h1>My <span className="highlight">Latest Work</span></h1>   
        </div>
        <div className="mywork-container">
            {mywork_data.map((work,index)=> {
                return <img key={index} src={work.w_img} alt="" />
            })}
        </div>
        <div className="mywork-showmore">
            <p>Show more</p>
            <img src="./white_arrow.png" alt=""  className="arrow-icon"/>
        </div>

    </div>
  )
}

export default MyWork