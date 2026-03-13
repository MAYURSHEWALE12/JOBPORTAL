import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Designer',
      company: 'Tech Solutions Inc.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      text: 'JobHub made finding my dream job so easy! The job filters and detailed descriptions helped me land the perfect position at a leading tech company. Highly recommended!',
      rating: 5
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Senior Developer',
      company: 'Innovation Labs',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      text: 'Best job portal I\'ve used. The user interface is intuitive, the job listings are relevant, and I got hired within 2 weeks of applying. Great experience overall!',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'UX/UI Designer',
      company: 'Creative Studios',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      text: 'The job alerts feature is fantastic! I was able to stay updated with new opportunities in my field. Found a great role that matches my skills perfectly.',
      rating: 5
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'Full Stack Developer',
      company: 'Digital Innovations',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      text: 'Professional, easy to use, and effective. The platform connected me with companies that were genuinely interested in my profile. Landed 3 interviews in a week!',
      rating: 5
    },
    {
      id: 5,
      name: 'Priya Sharma',
      role: 'Data Analyst',
      company: 'Data Insights Co.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      text: 'JobHub has amazing job posts from top companies. The application process is smooth and I received feedback from recruiters quickly. Truly impressed!',
      rating: 5
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2>What Our Users Say</h2>
        <p>Hear from professionals who found success with JobHub</p>
      </div>

      <div className="testimonials-container">
        <div className="testimonials-wrapper">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
              style={{
                transform: `translateX(${(index - currentIndex) * 100}%)`,
                opacity: index === currentIndex ? 1 : 0,
                visibility: index === currentIndex ? 'visible' : 'hidden'
              }}
            >
              <div className="testimonial-content">
                <div className="testimonial-header-top">
                  <div className="testimonial-user">
                    <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                    <div className="testimonial-user-info">
                      <h4 className="testimonial-name">{testimonial.name}</h4>
                      <p className="testimonial-role">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#ffb800" color="#ffb800" />
                    ))}
                  </div>
                </div>

                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-controls">
          <button className="nav-btn-testimonials prev" onClick={prevTestimonial}>
            <ChevronLeft size={24} />
          </button>
          <button className="nav-btn-testimonials next" onClick={nextTestimonial}>
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>

      <div className="testimonials-footer">
        <p>Join <span className="highlight">50,000+</span> professionals who found their dream job</p>
      </div>
    </section>
  )
}

export default TestimonialsSection
