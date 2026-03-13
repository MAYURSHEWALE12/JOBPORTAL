import React, { useState } from 'react'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import StatsSection from './components/StatsSection'
import FilterBar from './components/FilterBar'
import JobDetailsModal from './components/JobDetailsModal'
import Footer from './components/Footer'
import JobCard from './components/JobCard'
import { Search, Palette } from 'lucide-react'

function App() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      logo: 'https://imgs.search.brave.com/UK2eInEP5lpu78FXGAeZSGNJsnzId8tLxHgDv5P60_E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q0Lzlm/L2EzL2Q0OWZhMzUy/M2M4NGJlZjc2NmI0/YjJiZGU4Mjk2ZDIz/LmpwZw',
      company: 'Amazon',
      postedTime: '5 days ago',
      jobTitle: 'Senior UI/UX Designer',
      tags: ['Part-Time', 'Senior Level'],
      salary: '$120/hr',
      location: 'Mumbai, India',
      isSaved: false
    },
    {
      id: 2,
      logo : "https://imgs.search.brave.com/PdE0_txzUdHcbHT5AhV0yUQJQp1HsegZYHyXHuGZ3vs/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9j/L2MxL0dvb2dsZV8l/MjJHJTIyX2xvZ28u/c3Zn",
      company: 'Google',
      postedTime: '30 days ago',
      jobTitle: 'Graphic Designer',
      tags: ['Part-Time', 'Flexible Schedule'],
      salary: '$150-220k',
      location: 'Kochi, India',
      isSaved: true
    },
    {
      id: 3,
      logo :"https://imgs.search.brave.com/u4yzUQHzOGN1bHk-WjKRuJ7Lv_0E2jcxRf4wxdFjguc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvcHJl/dmlld3MvMDIzLzk4/Ni84NzAvbm9uXzJ4/L2RyaWJiYmxlLWxv/Z28tZHJpYmJibGUt/bG9nby10cmFuc3Bh/cmVudC1kcmliYmJs/ZS1pY29uLXRyYW5z/cGFyZW50LWZyZWUt/ZnJlZS1wbmcucG5n",
      company: 'Dribble',
      postedTime: '18 days ago',
      jobTitle: 'Senior Motion Designer',
      tags: ['Contract', 'Remote'],
      salary: '$85/hr',
      location: 'Chennai, India',
      isSaved: false
    }
  ])

  const [activeFilters, setActiveFilters] = useState({
    jobType: [],
    experience: '',
    location: ''
  })

  const [selectedJob, setSelectedJob] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleApply = (jobId) => {
    alert(`Applied for job ID: ${jobId}`)
  }

  const handleSave = (jobId) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, isSaved: !job.isSaved } : job
    ))
  }

  const handleFilterChange = (filters) => {
    setActiveFilters(filters)
  }

  const handleJobCardClick = (job) => {
    setSelectedJob(job)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedJob(null)
  }

  const handleModalApply = () => {
    alert(`Applied for ${selectedJob.jobTitle} at ${selectedJob.company}`)
    handleCloseModal()
  }

  const handleModalSave = () => {
    setJobs(jobs.map(job => 
      job.id === selectedJob.id ? { ...job, isSaved: !job.isSaved } : job
    ))
    setSelectedJob(prev => ({ ...prev, isSaved: !prev.isSaved }))
  }

  const getFilteredJobs = () => {
    return jobs.filter(job => {
      // Filter by job type
      if (activeFilters.jobType.length > 0) {
        const hasMatchingTag = job.tags.some(tag => 
          activeFilters.jobType.includes(tag)
        )
        if (!hasMatchingTag) return false
      }

      // Filter by experience level
      if (activeFilters.experience) {
        if (!job.tags.includes(activeFilters.experience)) return false
      }

      // Filter by location
      if (activeFilters.location) {
        if (!job.location.toLowerCase().includes(activeFilters.location.toLowerCase())) {
          return false
        }
      }

      return true
    })
  }

  const filteredJobs = getFilteredJobs()

  return (
    <>
      <NavBar />
      <Hero />
      <StatsSection />
      <FilterBar jobs={jobs} onFilterChange={handleFilterChange} />
      <div className='parent'>
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <div key={job.id} onClick={() => handleJobCardClick(job)}>
              <JobCard 
                logo={job.logo}
                logoIcon={job.logoIcon}
                company={job.company}
                postedTime={job.postedTime}
                jobTitle={job.jobTitle}
                tags={job.tags}
                salary={job.salary}
                location={job.location}
                isSaved={job.isSaved}
                onApply={() => handleApply(job.id)}
              />
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#999' }}>
            <p style={{ fontSize: '1.1rem' }}>No jobs found matching your filters.</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
      <JobDetailsModal 
        job={selectedJob}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onApply={handleModalApply}
        onSave={handleModalSave}
        isSaved={selectedJob?.isSaved || false}
      />
      <Footer />
    </>
  )
}

export default App
