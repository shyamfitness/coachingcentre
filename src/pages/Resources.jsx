import { useState } from 'react';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';
import { FaFilePdf, FaDownload, FaBookOpen } from 'react-icons/fa';

const resources = [
  {
    title: "Free Accountancy Notes - Class 11 & 12",
    description: "Comprehensive notes covering journal entries, final accounts, company accounts, and more with solved examples",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80",
    type: "Notes",
    duration: "15 Chapters",
    category: "notes",
    link: "#"
  },
  {
    title: "Economics Complete Syllabus Guide",
    description: "Detailed syllabus breakdown with topic-wise weightage, important concepts, and exam tips",
    thumbnail: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80",
    type: "Study Material",
    duration: "10 Chapters",
    category: "study-material",
    link: "#"
  },
  {
    title: "Score 90+ in Commerce - Expert Guide",
    description: "Step-by-step strategy to excel in commerce subjects with time management and answer writing tips",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80",
    type: "Study Guide",
    duration: "8 Modules",
    category: "study-material",
    link: "#"
  },
  {
    title: "CA Foundation Complete Study Material",
    description: "Comprehensive study material covering all subjects for CA Foundation",
    thumbnail: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80",
    type: "Study Material",
    duration: "120 hours",
    category: "study-material",
    link: "#"
  },
  {
    title: "B.Com Final Year Practice Papers",
    description: "Previous year papers with detailed solutions for B.Com Final Year",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80",
    type: "Practice Papers",
    duration: "40 papers",
    category: "practice-papers",
    link: "#"
  },
  {
    title: "Advanced Accounting Video Lectures",
    description: "In-depth video lectures on advanced accounting concepts",
    thumbnail: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80",
    type: "Video Lecture",
    duration: "40 hours",
    category: "video-lectures",
    link: "#"
  },
  {
    title: "Income Tax Quick Revision Notes",
    description: "Concise notes for quick revision of income tax concepts",
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80",
    type: "Notes",
    duration: "25 chapters",
    category: "notes",
    link: "#"
  },
  {
    title: "CS Executive Mock Tests",
    description: "Online mock tests for CS Executive preparation",
    thumbnail: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80",
    type: "Mock Test",
    duration: "10 tests",
    category: "mock-tests",
    link: "#"
  },
  {
    title: "Cost Accounting Study Material",
    description: "Complete study material for cost accounting",
    thumbnail: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80",
    type: "Study Material",
    duration: "80 hours",
    category: "study-material",
    link: "#"
  }
];

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredResources = resources
    .filter(resource => 
      activeCategory === 'all' || resource.category === activeCategory
    )
    .filter(resource =>
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
              <span className="text-accent-200 text-sm font-medium">Study Materials</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Learning Resources</h1>
            <p className="text-xl text-white/80">
              Access our comprehensive collection of study materials, practice papers, 
              and learning resources.
            </p>
          </div>
        </div>
      </BackgroundSection>

      {/* Search and Filter Section */}
      <BackgroundSection pattern="dots" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12">
            {/* Search Bar */}
            <div className="w-full md:w-96">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex gap-4 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                    activeCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-video rounded-lg overflow-hidden mb-6">
                  <img
                    src={resource.thumbnail}
                    alt={resource.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mb-4">
                  <span className="px-3 py-1 text-sm rounded-full bg-primary-100 text-primary-700">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {resource.duration}
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <a href={resource.link} target="_blank" rel="noopener noreferrer">
                      Access Resource
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Premium Resources */}
      <BackgroundSection
        image={images.classroom}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Premium Resources</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Get access to our exclusive collection of premium study materials and resources.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {premiumResources.map((resource, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center mb-4">
                    {resource.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-white/70">{resource.description}</p>
                </div>
                <Button asChild variant="accent" size="sm" className="w-full">
                  <a href={resource.link}>Learn More</a>
                </Button>
          </div>
        ))}
      </div>
        </div>
      </BackgroundSection>

      {/* CTA Section */}
      <BackgroundSection pattern="circuit" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Excel?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our coaching center to get access to all resources and personalized guidance.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="group">
              <a href="/admission">
                Enroll Now
                <svg
                  className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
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

const categories = [
  { id: 'all', name: 'All Resources' },
  { id: 'study-material', name: 'Study Material' },
  { id: 'practice-papers', name: 'Practice Papers' },
  { id: 'video-lectures', name: 'Video Lectures' },
  { id: 'notes', name: 'Notes' },
  { id: 'mock-tests', name: 'Mock Tests' }
];

const premiumResources = [
  {
    title: "One-on-One Mentoring",
    description: "Get personalized guidance from expert faculty members",
    icon: (
      <svg className="w-6 h-6 text-accent-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    link: "#"
  },
  {
    title: "Mock Interview Sessions",
    description: "Practice interviews with industry professionals",
    icon: (
      <svg className="w-6 h-6 text-accent-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    link: "#"
  },
  {
    title: "Doubt Solving Sessions",
    description: "Live sessions to clear your doubts and queries",
    icon: (
      <svg className="w-6 h-6 text-accent-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    link: "#"
  }
]; 