import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admission from './pages/Admission';
import Scholarship from './pages/Scholarship';
import Testimonials from './pages/Testimonials';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import WhatsAppButton from './components/WhatsAppButton';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InstituteHeader from './components/InstituteHeader';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          {/* Only show header, navbar, footer on non-admin pages */}
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route
              path="*"
              element={
                <>
                  <InstituteHeader />
                  <Navbar />
                </>
              }
            />
          </Routes>

          <div className="flex-1 flex flex-col">
            {/* Main content */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/scholarship" element={<Scholarship />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
            </Routes>
          </div>

          {/* Only show footer and WhatsApp button on non-admin pages */}
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route
              path="*"
              element={
                <>
                  <Footer />
                  <WhatsAppButton />
                </>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
