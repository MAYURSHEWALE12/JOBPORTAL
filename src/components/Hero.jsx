import React, { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

function Hero() {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchTerm, 'in', location)
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Find Your Dream Job</h1>
        <p className="hero-subtitle">
          Explore thousands of job listings and find the perfect opportunity for your career growth.
        </p>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-input-group">
            <div className="input-wrapper">
              <Search className="input-icon" size={20} />
              <input
                type="text"
                placeholder="Job title or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="input-wrapper">
              <MapPin className="input-icon" size={20} />
              <input
                type="text"
                placeholder="Location or remote..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="search-input"
              />
            </div>

            <button type="submit" className="search-btn">
              Search
            </button>
          </div>
        </form>

        <div className="hero-stats">
          <div className="stat-item">
            <h4>5,000+</h4>
            <p>Active Jobs</p>
          </div>
          <div className="stat-item">
            <h4>500+</h4>
            <p>Companies</p>
          </div>
          <div className="stat-item">
            <h4>50K+</h4>
            <p>Happy Users</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
