import { Link } from 'react-router-dom';

export default function InstituteHeader() {
  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-4 shadow-lg relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(120,119,198,0.1)_15%,rgba(255,255,255,0.05)_35%,transparent_50%,rgba(120,119,198,0.1)_85%,transparent_100%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,rgba(120,119,198,0.1),transparent)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 overflow-hidden rounded-full border-4 border-white/20 shadow-xl bg-gradient-to-br from-white/20 to-white/5 p-0.5">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src="/krishna-logo.png" 
                  alt="Lord Krishna" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-white/30 bg-gradient-to-br from-white/10 to-transparent"></div>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-col">
                <span className="font-extrabold text-5xl font-heading tracking-tight leading-none mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/90 drop-shadow-md">
                  Shyam Coaching
                </span>
                <span className="font-bold text-3xl font-heading tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white/90 to-white/80">
                  Centre
                </span>
              </div>
              <span className="text-lg text-white/80 font-medium tracking-wide mt-2 pl-1">
                Excellence in Commerce Education
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Link 
              to="/admission" 
              className="group relative inline-flex items-center justify-center px-8 py-3.5 font-heading text-lg font-bold bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-full overflow-hidden shadow-lg transition-all duration-300 hover:from-amber-600 hover:to-amber-700 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Counselling
                <svg className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link 
              to="/scholarship" 
              className="group relative inline-flex items-center justify-center px-8 py-3.5 font-heading text-lg font-bold bg-gradient-to-br from-white/10 to-white/5 text-white rounded-full overflow-hidden shadow-lg transition-all duration-300 hover:from-white/15 hover:to-white/10 hover:shadow-xl hover:-translate-y-0.5 border-2 border-white/20 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              <span className="relative z-10 flex items-center gap-2">
                Apply for Scholarship
                <svg className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 