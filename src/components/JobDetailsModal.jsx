import React from 'react'
import { X, MapPin, Briefcase, Clock, DollarSign, Tag } from 'lucide-react'

function JobDetailsModal({ job, isOpen, onClose, onApply, onSave, isSaved }) {
  if (!isOpen || !job) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-top">
            <div className="modal-logo-section">
              {job.logoIcon ? (
                <div className="modal-icon-logo">
                  <job.logoIcon size={40} />
                </div>
              ) : (
                <img src={job.logo} alt={job.company} className="modal-company-logo" />
              )}
            </div>
            <button className="modal-close-btn" onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          <div className="modal-title-section">
            <div>
              <h1 className="modal-job-title">{job.jobTitle}</h1>
              <p className="modal-company-name">{job.company}</p>
              <p className="modal-posted-time">Posted {job.postedTime}</p>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-info-grid">
            <div className="modal-info-item">
              <DollarSign size={20} className="modal-icon" />
              <div>
                <p className="modal-label">Salary</p>
                <p className="modal-value">{job.salary}</p>
              </div>
            </div>

            <div className="modal-info-item">
              <MapPin size={20} className="modal-icon" />
              <div>
                <p className="modal-label">Location</p>
                <p className="modal-value">{job.location}</p>
              </div>
            </div>

            <div className="modal-info-item">
              <Briefcase size={20} className="modal-icon" />
              <div>
                <p className="modal-label">Level</p>
                <p className="modal-value">
                  {job.tags.find(tag => tag.includes('Level')) || 'Not specified'}
                </p>
              </div>
            </div>

            <div className="modal-info-item">
              <Clock size={20} className="modal-icon" />
              <div>
                <p className="modal-label">Type</p>
                <p className="modal-value">
                  {job.tags.find(tag => ['Full-Time', 'Part-Time', 'Contract', 'Remote'].includes(tag)) || 'Not specified'}
                </p>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3>Job Description</h3>
            <p>
              We are looking for an experienced professional to join our dynamic team. 
              This is an exciting opportunity to work on innovative projects and grow your career 
              with a leading company in the industry. You'll be working alongside talented professionals 
              in a collaborative environment.
            </p>
          </div>

          <div className="modal-section">
            <h3>Requirements</h3>
            <ul>
              <li>5+ years of professional experience</li>
              <li>Strong communication and teamwork skills</li>
              <li>Experience with modern technologies and tools</li>
              <li>Problem-solving mindset and attention to detail</li>
              <li>Bachelor's degree in related field preferred</li>
            </ul>
          </div>

          <div className="modal-section">
            <h3>Responsibilities</h3>
            <ul>
              <li>Design and develop innovative solutions</li>
              <li>Collaborate with cross-functional teams</li>
              <li>Participate in code reviews and knowledge sharing</li>
              <li>Contribute to project documentation</li>
              <li>Mentor junior team members</li>
            </ul>
          </div>

          <div className="modal-tags-section">
            <h3>Tags</h3>
            <div className="modal-tags">
              {job.tags.map((tag, index) => (
                <span key={index} className="modal-tag">
                  <Tag size={14} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            className={`modal-save-btn ${isSaved ? 'saved' : ''}`}
            onClick={onSave}
          >
            {isSaved ? '❤️ Saved' : '🤍 Save Job'}
          </button>
          <button className="modal-apply-btn" onClick={onApply}>
            Apply Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default JobDetailsModal
