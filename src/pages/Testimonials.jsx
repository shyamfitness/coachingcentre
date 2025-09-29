import { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';

const testimonials = [
  {
    name: 'Anjali Gupta',
    marks: '96%',
    year: '2023',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
    quote: 'Best coaching for commerce! Shyam Sir explains every concept so clearly. I scored 96% in 12th CBSE!',
  },
  {
    name: 'Rahul Verma',
    marks: '92%',
    year: '2023',
    photo: 'https://randomuser.me/api/portraits/men/43.jpg',
    quote: 'Personal attention and regular tests helped me score high in B.Com. Highly recommended!',
  },
  {
    name: 'Priya Singh',
    marks: '94%',
    year: '2023',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    quote: 'The scholarship test gave me a great discount and confidence boost! Thank you Shyam Coaching.',
  },
  {
    name: 'Amit Kumar',
    marks: '90%',
    year: '2022',
    photo: 'https://randomuser.me/api/portraits/men/55.jpg',
    quote: 'Concept clarity and doubt sessions are the best here. I improved my marks a lot!',
  },
  {
    name: 'Sneha Mishra',
    marks: '95%',
    year: '2022',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    quote: 'Shyam Sir is the best mentor for commerce. The environment is very supportive.',
  },
];

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTestimonials = activeFilter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === activeFilter);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <BackgroundSection
        image={images.success}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/20 backdrop-blur-sm border border-accent-500/20 mb-6">
              <span className="text-accent-200 text-sm font-medium">Success Stories</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Student Testimonials</h1>
            <p className="text-xl text-white/80">
              Hear from our students about their journey and success stories at 
              Shyam Coaching Centre.
            </p>
          </div>
        </div>
      </BackgroundSection>

      {/* Statistics Section */}
      <BackgroundSection pattern="dots" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Testimonials Section */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Students Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Read testimonials from our students who have achieved their goals and 
              built successful careers with our guidance.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12">
            {['all', 'board', 'competitive', 'placement'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeFilter === filter
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-100">
                    <img 
                      src={testimonial.photo} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.marks} | {testimonial.year}</p>
                  </div>
                </div>
                <div className="mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Video Testimonials */}
      <BackgroundSection
        image={images.classroom}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Video Testimonials</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Watch our students share their experiences and success stories.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {videoTestimonials.map((video, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{video.title}</h3>
                <p className="text-white/70">{video.description}</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* CTA Section */}
      <BackgroundSection pattern="circuit" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Success Story</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of our growing community of successful students. Start your journey 
            with Shyam Coaching Centre today.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="group">
              <a href="/admission">
                Start Your Journey
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </BackgroundSection>
    </div>
  );
}

const stats = [
  { value: "1000+", label: "Success Stories" },
  { value: "95%", label: "Placement Rate" },
  { value: "85%", label: "First Attempt Success" },
  { value: "100+", label: "Top Rankers" }
];

const videoTestimonials = [
  {
    title: "Journey to CA Final",
    description: "Watch how our student cleared CA Final with AIR 5",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80"
  },
  {
    title: "Success in CS",
    description: "Our student shares her experience of clearing CS Executive",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80"
  },
  {
    title: "Board Exam Success",
    description: "How we helped students achieve 95%+ in board exams",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80"
  }
]; 