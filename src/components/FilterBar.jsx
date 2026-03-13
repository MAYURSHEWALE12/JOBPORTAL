import React, { useState } from 'react'
import { Filter, X } from 'lucide-react'

function FilterBar({ jobs, onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState({
    jobType: [],
    experience: '',
    location: ''
  })

  const jobTypes = ['Full-Time', 'Part-Time', 'Contract', 'Remote']
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level']

  const handleJobTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      jobType: prev.jobType.includes(type)
        ? prev.jobType.filter(t => t !== type)
        : [...prev.jobType, type]
    }))
  }

  const handleExperienceChange = (e) => {
    setFilters(prev => ({
      ...prev,
      experience: e.target.value
    }))
  }

  const handleLocationChange = (e) => {
    setFilters(prev => ({
      ...prev,
      location: e.target.value
    }))
  }

  const applyFilters = () => {
    onFilterChange(filters)
    setIsOpen(false)
  }

  const clearFilters = () => {
    setFilters({
      jobType: [],
      experience: '',
      location: ''
    })
    onFilterChange({
      jobType: [],
      experience: '',
      location: ''
    })
  }

  const hasActiveFilters = filters.jobType.length > 0 || filters.experience || filters.location

  return (
    <div className="filter-container">
      <button className="filter-toggle" onClick={() => setIsOpen(!isOpen)}>
        <Filter size={20} />
        <span>Filters</span>
        {hasActiveFilters && <span className="filter-badge">{filters.jobType.length + (filters.experience ? 1 : 0) + (filters.location ? 1 : 0)}</span>}
      </button>

      {isOpen && (
        <div className="filter-panel">
          <div className="filter-header">
            <h3>Filter Jobs</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="filter-section">
            <h4>Job Type</h4>
            <div className="filter-options">
              {jobTypes.map(type => (
                <label key={type} className="filter-label">
                  <input
                    type="checkbox"
                    checked={filters.jobType.includes(type)}
                    onChange={() => handleJobTypeChange(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4>Experience Level</h4>
            <select value={filters.experience} onChange={handleExperienceChange} className="filter-select">
              <option value="">All Levels</option>
              {experienceLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <h4>Location</h4>
            <input
              type="text"
              placeholder="Enter location..."
              value={filters.location}
              onChange={handleLocationChange}
              className="filter-input"
            />
          </div>

          <div className="filter-actions">
            <button className="filter-btn clear-btn" onClick={clearFilters}>
              Clear All
            </button>
            <button className="filter-btn apply-btn" onClick={applyFilters}>
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FilterBar
