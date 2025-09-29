import { Link } from 'react-router-dom';
import { FaLightbulb, FaChalkboardTeacher, FaClipboardCheck, FaUserGraduate } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';
import { useState } from 'react';

const features = [
  {
    icon: <FaLightbulb className="text-primary text-3xl mb-2" />,
    title: 'Concept Clarity',
    desc: 'Every topic explained from basics to advanced with real-life examples.'
  },
  {
    icon: <FaClipboardCheck className="text-primary text-3xl mb-2" />,
    title: 'Regular Tests',
    desc: 'Frequent assessments and practice sheets for exam readiness.'
  },
  {
    icon: <FaChalkboardTeacher className="text-primary text-3xl mb-2" />,
    title: 'Expert Faculty',
    desc: '15+ years of experience, personal attention, and mentoring.'
  },
  {
    icon: <FaUserGraduate className="text-primary text-3xl mb-2" />,
    title: 'High Results',
    desc: 'Consistent 90%+ results in board and university exams.'
  },
];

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
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <BackgroundSection
        image={images.students}
        imageOpacity={0.2}
        pattern="circuit"
        patternOpacity={0.1}
        overlay
        dark
        className="py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <span className="animate-pulse w-2 h-2 rounded-full bg-accent-400"></span>
              <span className="text-white/90 text-sm font-medium">Admissions Open for 2024-25</span>
            </div>
            <h1 className="text-5xl font-bold font-heading mb-6 animate-fade-in">
              Empowering Future Commerce Leaders
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Join Shyam Coaching Centre for expert guidance in commerce education. 
              Our experienced faculty and proven methodology ensure your success.
            </p>
            <div className="flex gap-4">
              <Button size="lg" asChild className="group">
                <Link to="/admission">
                  Start Learning Today
                  <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </BackgroundSection>

      {/* Statistics Section */}
      <BackgroundSection pattern="dots" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Features Section */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} 
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Programs Overview */}
      <BackgroundSection
        image={images.classroom}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Programs</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Choose from our comprehensive range of commerce education programs
            </p>
          </div>
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg border border-white/20 p-1 bg-white/5 backdrop-blur-sm">
              {programs.map((program, idx) => (
                <button
                  key={idx}
                  className={`px-6 py-2 rounded-md transition-all ${
                    activeTab === idx 
                      ? 'bg-white text-primary-900' 
                      : 'text-white/80 hover:text-white'
                  }`}
                  onClick={() => setActiveTab(idx)}
                >
                  {program.title}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">{programs[activeTab].title}</h3>
                <p className="text-white/80 mb-6">{programs[activeTab].description}</p>
                <ul className="space-y-4">
                  {programs[activeTab].features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-white/80">
                      <svg className="w-5 h-5 text-accent-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button asChild>
                    <Link to="/courses">Learn More</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img 
                  src={programs[activeTab].image} 
                  alt={programs[activeTab].title}
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute inset-0 rounded-lg border border-white/20"></div>
              </div>
            </div>
          </div>
        </div>
      </BackgroundSection>

      {/* Testimonial Carousel */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">What Our Students Say</h2>
        <div className="max-w-3xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            spaceBetween={30}
            slidesPerView={1}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center w-full">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary-200 mb-6 shadow-lg"
                  />
                  <p className="italic text-gray-700 text-xl mb-6 text-center leading-relaxed">"{t.quote}"</p>
                  <div className="font-bold text-primary-700 text-xl mb-1">{t.name}</div>
                  <div className="text-accent-600 font-semibold">{t.marks} | {t.year}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="text-center mt-8">
          <Link 
            to="/testimonials" 
            className="text-primary-700 font-semibold hover:text-primary-800 hover:underline text-lg"
          >
            See More Testimonials →
          </Link>
        </div>
      </section>

      {/* Success Stories */}
      <BackgroundSection
        image={images.success}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-2 border-white/20">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{story.name}</h3>
                <div className="px-3 py-1 bg-accent-500/20 text-accent-200 rounded-full text-sm font-medium inline-block mb-4">
                  {story.achievement}
                </div>
                <p className="text-white/70 italic">"{story.testimonial}"</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Timeline Section */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                      <div className="text-sm font-medium text-primary-600 mb-2">{item.year}</div>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary-600 border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BackgroundSection>

      {/* CTA Section */}
      <BackgroundSection
        image={images.library}
        pattern="circuit"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join our community of successful students and take the first step towards 
            your bright future in commerce.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild className="group">
              <Link to="/admission">
                Enroll Now
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </BackgroundSection>
    </div>
  );
}

const statistics = [
  { value: "1000+", label: "Students Enrolled" },
  { value: "95%", label: "Success Rate" },
  { value: "50+", label: "Expert Faculty" },
  { value: "12+", label: "Years of Excellence" }
];

const programs = [
  {
    title: "11th Commerce",
    description: "Build a strong foundation in commerce with our comprehensive program designed for class 11 students.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80",
    features: [
      "Complete syllabus coverage with practical examples",
      "Regular tests and assessments",
      "Doubt clearing sessions",
      "Study materials and practice sheets"
    ]
  },
  {
    title: "12th Commerce",
    description: "Prepare for board exams and build a strong foundation for higher studies with our specialized program.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80",
    features: [
      "Board exam preparation",
      "Previous year paper analysis",
      "Career counseling sessions",
      "Extra focus on important topics"
    ]
  },
  {
    title: "B.Com",
    description: "Comprehensive degree program with specialization options and industry exposure.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
    features: [
      "Specialized faculty for each subject",
      "Industry exposure and case studies",
      "Placement assistance",
      "Professional development workshops"
    ]
  }
];

const timeline = [
  {
    year: "2010",
    title: "Foundation",
    description: "Started with a vision to provide quality commerce education in Basti."
  },
  {
    year: "2015",
    title: "Expansion",
    description: "Expanded facilities and introduced new programs to meet growing demand."
  },
  {
    year: "2018",
    title: "Excellence Center",
    description: "Recognized as a center of excellence in commerce education."
  },
  {
    year: "2020",
    title: "Digital Transformation",
    description: "Introduced hybrid learning model with digital resources."
  },
  {
    year: "2023",
    title: "New Milestone",
    description: "Achieved 1000+ successful alumni and expanded to new courses."
  }
];

const successStories = [
  {
    name: "Rahul Sharma",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80",
    achievement: "CA Final Cleared | First Attempt",
    testimonial: "The structured approach and mentorship at Shyam Coaching Centre were instrumental in my success."
  },
  {
    name: "Priya Patel",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
    achievement: "Ranked in Top 100 | CS Executive",
    testimonial: "The faculty's dedication and comprehensive study material made all the difference."
  },
  {
    name: "Amit Kumar",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80",
    achievement: "CMA Inter | AIR 5",
    testimonial: "The practical approach to problem-solving helped me excel in my exams."
  }
]; 