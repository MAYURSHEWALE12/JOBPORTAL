import React from 'react'
import { Bookmark } from 'lucide-react'

function JobCard({ logo, logoIcon: LogoIcon, company, postedTime, jobTitle, tags, salary, location, onApply, isSaved }) {
  return (
    <div className='job-card'>
      <div className="card-top">
        <div className="logo-section">
          {LogoIcon ? (
            <div className="icon-logo">
              <LogoIcon size={40} />
            </div>
          ) : (
            <img src={logo} alt={company} className="company-logo" />
          )}
        </div>
        <button className={`save-btn ${isSaved ? 'saved' : ''}`}>
          <Bookmark 
            size={20} 
            fill={isSaved ? 'currentColor' : 'none'}
            stroke={isSaved ? 'currentColor' : '#ccc'}
          />
        </button>
      </div>

      <div className="card-middle">
        <p className="company-name">{company} <span className="posted-time">{postedTime}</span></p>
        <h3 className="job-title">{jobTitle}</h3>
        
        <div className="tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="card-bottom">
        <div className="salary-location">
          <p className="salary">{salary}</p>
          <p className="location">{location}</p>
        </div>
        <button className="apply-btn" onClick={onApply}>Apply now</button>
      </div>
    </div>
  )
}

export default JobCard
