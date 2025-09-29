import { useState } from 'react';
import BackgroundSection from '../components/ui/BackgroundSection';
import { Button } from '../components/ui/Button';
import { images } from '../assets/design';

const QUESTIONS = [
  {
    q: 'What is the basic accounting equation?',
    options: [
      'Assets = Liabilities + Capital',
      'Assets = Expenses + Income',
      'Liabilities = Assets + Capital',
      'Capital = Assets + Liabilities',
    ],
    answer: 0,
  },
  {
    q: 'Who is known as the father of Economics?',
    options: [
      'Adam Smith', 'Alfred Marshall', 'J.M. Keynes', 'Milton Friedman'],
    answer: 0,
  },
  {
    q: 'Which is NOT a feature of Business Studies?',
    options: [
      'Management', 'Marketing', 'Photosynthesis', 'Finance'],
    answer: 2,
  },
  {
    q: 'Which document is used for bank reconciliation?',
    options: [
      'Pass Book', 'Invoice', 'Ledger', 'Voucher'],
    answer: 0,
  },
  {
    q: 'What is the full form of GST?',
    options: [
      'Goods and Service Tax', 'General Sales Tax', 'Gross Service Tax', 'Goods and Simple Tax'],
    answer: 0,
  },
  {
    q: 'Which is a direct tax?',
    options: [
      'Income Tax', 'GST', 'Sales Tax', 'Excise Duty'],
    answer: 0,
  },
  {
    q: 'Who prepares the Balance Sheet?',
    options: [
      'Auditor', 'Accountant', 'Manager', 'Shareholder'],
    answer: 1,
  },
  {
    q: 'Which is a current asset?',
    options: [
      'Land', 'Building', 'Inventory', 'Machinery'],
    answer: 2,
  },
  {
    q: 'Which is a source of revenue for a business?',
    options: [
      'Loan', 'Sales', 'Investment', 'Purchase'],
    answer: 1,
  },
  {
    q: 'Which is a liability?',
    options: [
      'Debtors', 'Creditors', 'Stock', 'Cash'],
    answer: 1,
  },
];

function getDiscount(score) {
  if (score === 10) return 50;
  if (score >= 8) return 40;
  if (score >= 6) return 30;
  if (score >= 4) return 20;
  if (score >= 2) return 10;
  return 0;
}

export default function Scholarship() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '',
    school: '',
    percentage: '',
    familyIncome: '',
    reason: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setShowSuccess(true);
  };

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
              <span className="animate-pulse w-2 h-2 rounded-full bg-accent-400"></span>
              <span className="text-accent-200 text-sm font-medium">Up to 100% Scholarship Available</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Scholarship Program</h1>
            <p className="text-xl text-white/80">
              We believe that quality education should be accessible to all. Apply for our 
              scholarship program and get a chance to study with reduced fees.
            </p>
          </div>
        </div>
      </BackgroundSection>

      {/* Scholarship Categories */}
      <BackgroundSection pattern="dots" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Scholarship Categories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {scholarshipCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary-600 font-medium">
                    Up to {category.discount}% off
                  </span>
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full">
                    {category.eligibility}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>

      {/* Application Form */}
      <BackgroundSection pattern="grid" className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {showSuccess ? (
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">Application Submitted!</h2>
              <p className="text-gray-600 mb-8">
                Thank you for applying. We will review your application and contact you soon 
                for the scholarship test details.
              </p>
              <Button onClick={() => {
                setShowSuccess(false);
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  class: '',
                  school: '',
                  percentage: '',
                  familyIncome: '',
                  reason: ''
                });
              }}>
                Submit Another Application
              </Button>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Apply for Scholarship</h2>
                <p className="text-gray-600">
                  Fill out the form below to apply for our scholarship program. Make sure to 
                  provide accurate information for better evaluation.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Class Applying For
                    </label>
                    <select
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.class}
                      onChange={(e) => handleChange('class', e.target.value)}
                    >
                      <option value="">Select Class</option>
                      <option value="11th">11th Commerce</option>
                      <option value="12th">12th Commerce</option>
                      <option value="bcom">B.Com</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current School/College
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.school}
                      onChange={(e) => handleChange('school', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Exam Percentage
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.percentage}
                      onChange={(e) => handleChange('percentage', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Family Income
                    </label>
                    <select
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.familyIncome}
                      onChange={(e) => handleChange('familyIncome', e.target.value)}
                    >
                      <option value="">Select Income Range</option>
                      <option value="below-2l">Below 2 Lakhs</option>
                      <option value="2l-5l">2-5 Lakhs</option>
                      <option value="5l-8l">5-8 Lakhs</option>
                      <option value="above-8l">Above 8 Lakhs</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Why do you deserve this scholarship?
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.reason}
                      onChange={(e) => handleChange('reason', e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="flex justify-center mt-8">
                  <Button type="submit" size="lg" className="group">
                    Submit Application
                    <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </BackgroundSection>

      {/* Process Section */}
      <BackgroundSection
        image={images.classroom}
        pattern="dots"
        overlay
        dark
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Scholarship Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-accent-200">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-white/20 -z-10 transform translate-x-1/2">
                    <div className="absolute top-1/2 right-0 w-3 h-3 bg-accent-400 rounded-full transform -translate-y-1/2"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </BackgroundSection>
    </div>
  );
}

const scholarshipCategories = [
  {
    title: "Merit Scholarship",
    description: "For students with exceptional academic performance in their previous examinations.",
    discount: "100",
    eligibility: "90%+ marks",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )
  },
  {
    title: "Need-Based Scholarship",
    description: "Financial assistance for students from economically weaker sections.",
    discount: "75",
    eligibility: "Income Based",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Special Talent Scholarship",
    description: "For students who have shown exceptional skills in extracurricular activities.",
    discount: "50",
    eligibility: "Performance Based",
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    )
  }
];

const process = [
  {
    title: "Apply Online",
    description: "Fill out the scholarship application form with accurate details."
  },
  {
    title: "Document Verification",
    description: "Submit required documents for verification of eligibility."
  },
  {
    title: "Scholarship Test",
    description: "Take the scholarship test to evaluate your knowledge."
  },
  {
    title: "Final Selection",
    description: "Selected candidates will be notified about scholarship details."
  }
]; 