import { Link } from 'react-router-dom';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';
import { useState } from 'react';

export default function About() {
  const [activeAchievement, setActiveAchievement] = useState(0);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <BackgroundSection
        image={images.library}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/20 backdrop-blur-sm border border-accent-500/20 mb-6">
              <span className="text-accent-200 text-sm font-medium">Trusted by 1000+ Students</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-white/80">
              Shyam Coaching Centre has been nurturing commerce talent since 2010. 
              We believe in providing quality education that builds strong foundations 
              for successful careers.
            </p>
          </div>
        </div>
      </BackgroundSection>

      {/* Mission & Vision */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To provide comprehensive commerce education that empowers students 
                with knowledge, skills, and confidence to excel in their academic 
                and professional journeys.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600">
                To be recognized as the leading commerce coaching institute, known for 
                our innovative teaching methods, student success stories, and contribution 
                to the field of commerce education.
              </p>
            </div>
          </div>
        </div>
      </BackgroundSection>

      {/* Achievements Carousel */}
      <BackgroundSection
        image={images.success}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Achievements</h2>
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg border border-white/20 p-1 bg-white/5 backdrop-blur-sm">
              {achievements.map((achievement, idx) => (
                <button
                  key={idx}
                  className={`px-6 py-2 rounded-md transition-all ${
                    activeAchievement === idx 
                      ? 'bg-white text-primary-900' 
                      : 'text-white/80 hover:text-white'
                  }`}
                  onClick={() => setActiveAchievement(idx)}
                >
                  {achievement.year}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">{achievements[activeAchievement].title}</h3>
                <p className="text-white/80 mb-6">{achievements[activeAchievement].description}</p>
                <ul className="space-y-4">
                  {achievements[activeAchievement].highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-white/80">
                      <svg className="w-5 h-5 text-accent-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img 
                  src={achievements[activeAchievement].image} 
                  alt={achievements[activeAchievement].title}
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute inset-0 rounded-lg border border-white/20"></div>
              </div>
            </div>
          </div>
        </div>
      </BackgroundSection>

      {/* Our Team */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Meet Our Team</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Our experienced faculty members are dedicated to providing the best commerce education
            and ensuring student success.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-primary-100">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-center mb-2">{member.name}</h3>
                <p className="text-primary-600 text-center text-sm font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-center mb-4">{member.description}</p>
                <div className="flex justify-center gap-4">
                  {member.specializations.map((spec, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Our Values */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* CTA Section */}
      <BackgroundSection
        image={images.success}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Success Story</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Be part of our growing community of successful commerce professionals. 
            Take the first step towards your bright future today.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild className="group">
              <Link to="/admission">
                Start Your Journey
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </BackgroundSection>
    </div>
  );
}

const achievements = [
  {
    year: "2023",
    title: "Excellence in Commerce Education",
    description: "Recognized as the leading commerce coaching institute in the region.",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&q=80",
    highlights: [
      "100+ students scored above 90% in board exams",
      "25+ students cleared CA Foundation",
      "Regional award for educational excellence",
      "Launched digital learning platform"
    ]
  },
  {
    year: "2022",
    title: "Student Success Milestone",
    description: "Record-breaking achievements by our students in various examinations.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80",
    highlights: [
      "95% success rate in board exams",
      "20+ rank holders in competitive exams",
      "Expanded faculty team",
      "New specialized programs launched"
    ]
  },
  {
    year: "2021",
    title: "Digital Transformation",
    description: "Successfully adapted to hybrid learning model during challenging times.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80",
    highlights: [
      "Launched online learning platform",
      "Virtual doubt clearing sessions",
      "Digital study materials",
      "Interactive learning tools"
    ]
  }
];

const team = [
  {
    name: "Shyam Kumar",
    role: "Founder & Lead Instructor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
    description: "15+ years of experience in commerce education with expertise in accounting and finance.",
    specializations: ["Accounts", "Finance"]
  },
  {
    name: "Priya Singh",
    role: "Senior Faculty",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
    description: "Expert in business studies and economics with 10+ years of teaching experience.",
    specializations: ["Economics", "Business"]
  },
  {
    name: "Rajesh Verma",
    role: "Course Coordinator",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80",
    description: "Specializes in corporate law and business mathematics with practical industry experience.",
    specializations: ["Law", "Mathematics"]
  }
];

const values = [
  {
    title: "Excellence",
    description: "We strive for excellence in everything we do, from teaching methods to student support.",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    title: "Innovation",
    description: "We continuously innovate our teaching methods to provide the best learning experience.",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    title: "Integrity",
    description: "We maintain the highest standards of integrity in our teaching and operations.",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
]; 