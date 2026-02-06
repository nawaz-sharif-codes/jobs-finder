import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
        <div className="header">
            <i id={props.job.companyLogo.logoId} className={props.job.companyLogo.logoClass}></i>
            <div className="save">
                <span id='save-span'>Save</span>
                <i id='saved-logo' className="fa-regular fa-bookmark"></i>
            </div>
        </div>
        <div className="job-description">
            <div className="company-details">
                <span>{props.job.companyName}</span> 
                <span id='days-span'>{props.job.publishedDate}</span>
            </div>
            <span><b>{props.job.jobTitle}</b></span>
            <div className="contract-position-div">
                <span className='contract-text'>{props.job.jobContract}</span>
                <span className='contract-text' id='position-level'>{props.job.jobPosition}</span>
            </div>
        </div>
        <div className="footer">
            <div className="salary">
                <span><b>{props.job.salary}</b></span>
                <span id='mumbai-span'>{props.job.jobLocation}</span>
            </div>
            <button id='apply-button'>Apply now</button>
        </div>
    </div>
  )
}

export default Card