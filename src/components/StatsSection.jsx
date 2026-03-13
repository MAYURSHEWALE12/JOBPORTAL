import React, { useState, useEffect } from 'react'
import { Briefcase, Building2, Users, TrendingUp } from 'lucide-react'

function StatsSection() {
  const [stats, setStats] = useState([
    { id: 1, icon: Briefcase, label: 'Active Jobs', value: '0', target: 5000, color: '#667eea' },
    { id: 2, icon: Building2, label: 'Companies', value: '0', target: 500, color: '#764ba2' },
    { id: 3, icon: Users, label: 'Job Seekers', value: '0', target: 50000, color: '#ff1493' },
    { id: 4, icon: TrendingUp, label: 'Placements', value: '0', target: 10000, color: '#00d4ff' }
  ])

  useEffect(() => {
    // Animate counter
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const now = Date.now()
      const progress = Math.min((now - startTime) / duration, 1)

      setStats(prevStats =>
        prevStats.map(stat => ({
          ...stat,
          value: Math.floor(stat.target * progress).toLocaleString()
        }))
      )

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [])

  return (
    <section className="stats-section">
      <div className="stats-header">
        <h2>Our Impact</h2>
        <p>Connecting talented professionals with great opportunities</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const StatIcon = stat.icon
          return (
            <div key={stat.id} className="stat-card">
              <div className="stat-icon-wrapper" style={{ backgroundColor: `${stat.color}20` }}>
                <StatIcon size={32} style={{ color: stat.color }} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">
                  {stat.value}
                  <span className="stat-plus">+</span>
                </h3>
              </div>
              <div className="stat-bar" style={{ backgroundColor: `${stat.color}40` }}>
                <div 
                  className="stat-bar-fill" 
                  style={{ 
                    backgroundColor: stat.color,
                    width: `${(parseInt(stat.value.replace(/,/g, '')) / stat.target) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="stats-footer">
        <p>Join thousands of professionals finding their perfect job match</p>
      </div>
    </section>
  )
}

export default StatsSection
