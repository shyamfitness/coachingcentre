import { Link } from 'react-router-dom';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';

const courses = [
  {
    title: "11th Commerce",
    duration: "1 Year",
    level: "Foundation",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80",
    description: "Comprehensive foundation course covering basic commerce concepts and principles.",
    features: [
      "Complete syllabus coverage",
      "Regular mock tests"
    ]
  },
  {
    title: "12th Commerce",
    duration: "1 Year",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80",
    description: "Advanced commerce education preparing students for board exams and competitive exams.",
    features: [
      "Board exam preparation",
      "Career counseling"
    ]
  },
  {
    title: "B.Com Program",
    duration: "3 Years",
    level: "Professional",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
    description: "Comprehensive degree program with specialization options and practical training.",
    features: [
      "Industry exposure",
      "Placement assistance"
    ]
  }
];

const additionalPrograms = [
  {
    title: "Crash Courses",
    features: [
      "Intensive exam preparation",
      "Topic-wise revision",
      "Previous year paper analysis",
      "Expert doubt clearing sessions"
    ]
  },
  {
    title: "Special Batches",
    features: [
      "Weekend classes",
      "Evening batches",
      "Personal mentoring",
      "Flexible scheduling"
    ]
  }
];

export default function Courses() {
  return (
    <div className="space-y-20 pb-20">
      {/* Header */}
      <BackgroundSection
        image={images.classroom}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Courses</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Comprehensive commerce education programs designed to help you excel in your career.
            Choose from our wide range of specialized courses.
          </p>
        </div>
      </BackgroundSection>

      {/* Main Courses */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Programs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="aspect-video relative">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {course.duration}
                    </span>
                    <span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{course.features[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{course.features[1]}</span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button className="w-full" asChild>
                      <Link to="/admission">Enroll Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Additional Programs */}
      <BackgroundSection
        image={images.studying}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Additional Programs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {additionalPrograms.map((program, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-4">{program.title}</h3>
                <ul className="space-y-3 mb-6">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-white/80">
                      <svg className="w-5 h-5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/contact">Learn More</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* CTA Section */}
      <BackgroundSection
        image={images.books}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Your Learning Journey Today</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Take the first step towards your successful career in commerce. 
            Our expert faculty is here to guide you every step of the way.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/admission">Apply Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/scholarship">Check Scholarships</Link>
            </Button>
          </div>
        </div>
      </BackgroundSection>
    </div>
  );
} 