import React from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Search, 
  User, 
  PlusCircle, 
  LayoutDashboard, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Bookmark
} from 'lucide-react';
import { useAuth } from './lib/AuthContext';
import { cn } from './lib/utils';

// Pages
import JobsPage from './pages/Jobs';
import DashboardPage from './pages/Dashboard';
import ProfilePage from './pages/Profile';
import PostJobPage from './pages/PostJob';
import JobDetailPage from './pages/JobDetail';

const Home = () => {
  const { user, signIn } = useAuth();
  return (
    <div className="pt-20">
      <section className="bg-white px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Next-Gen AI Job Search
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl leading-[1.1]"
        >
          Your next <span className="text-blue-600">big move</span> <br /> starts right here.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-xl text-slate-500 max-w-2xl mx-auto font-medium"
        >
          Join Nexus Jobs to connect with top recruiters and build your career with AI-powered insights and smart job matching.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto"
        >
          <div className="relative flex-1 w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search roles like 'Product Designer'" 
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-all font-medium text-lg"
            />
          </div>
          <Link to="/jobs">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 w-full sm:w-auto h-full text-lg">
              Explore Jobs
            </button>
          </Link>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Trending Roles</h2>
            <p className="text-slate-500 mt-2">Latest high-impact opportunities on the platform.</p>
          </div>
          <Link to="/jobs" className="text-blue-600 font-bold hover:underline">View All Jobs</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Senior UI Architect", company: "Meta", loc: "Menlo Park, CA", type: "Remote", pay: "$180k - $220k" },
            { title: "Lead Product Manager", company: "Stripe", loc: "New York, NY", type: "Full-time", pay: "$150k - $190k" },
            { title: "AI Research Engineer", company: "OpenAI", loc: "San Francisco, CA", type: "On-site", pay: "$200k - $250k" }
          ].map((job, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="glass-card p-8 rounded-3xl hover:translate-y-[-8px] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                  <Briefcase className="text-blue-600 h-7 w-7" />
                </div>
                <button className="text-slate-300 hover:text-blue-500">
                  <Bookmark className="h-6 w-6" />
                </button>
              </div>
              <h3 className="mt-6 text-2xl font-black text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">{job.title}</h3>
              <p className="text-slate-500 font-bold mt-1 uppercase tracking-wider text-xs">{job.company} • {job.loc}</p>
              <div className="mt-8 flex items-center gap-2">
                <span className="px-4 py-1.5 rounded-xl bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest">{job.type}</span>
                <span className="px-4 py-1.5 rounded-xl bg-slate-50 text-slate-600 text-xs font-black uppercase tracking-widest">{job.pay}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Navbar = () => {
  const { user, profile, signIn, signOut } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-200">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 italic">NEXUS</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link to="/jobs" className="text-slate-500 hover:text-blue-600 font-bold transition-colors">Jobs</Link>
            <Link to="/" className="text-slate-500 hover:text-blue-600 font-bold transition-colors">Companies</Link>
            {profile?.role === 'recruiter' && (
              <Link to="/post-job" className="flex items-center gap-1.5 text-blue-600 font-black uppercase tracking-widest text-xs">
                <PlusCircle className="h-4 w-4" /> Post a Job
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <div className="flex items-center gap-4">
                <button className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Bell className="h-5 w-5" />
                </button>
                <div className="h-8 w-px bg-slate-100 mx-1" />
                <Link to="/dashboard" className="flex items-center gap-3 group px-2 py-1.5 hover:bg-slate-50 rounded-2xl transition-colors">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                    {user.photoURL ? <img src={user.photoURL} alt="Profile" /> : <User className="h-5 w-5 text-slate-500" />}
                  </div>
                  <div className="hidden xl:block">
                    <p className="text-sm font-black text-slate-900 group-hover:text-blue-600">{profile?.displayName?.split(' ')[0] || 'User'}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{profile?.role}</p>
                  </div>
                </Link>
                <Link to="/profile">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <User className="h-5 w-5" />
                  </button>
                </Link>
              </div>
            ) : (
              <button 
                onClick={signIn}
                className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 space-y-6">
              <Link to="/jobs" className="block text-xl font-black text-slate-900">Find Jobs</Link>
              {profile?.role === 'recruiter' && (
                <Link to="/post-job" className="block text-xl font-black text-blue-600">Post a Job</Link>
              )}
              {user ? (
                <>
                  <Link to="/dashboard" className="block text-xl font-black text-slate-900">Dashboard</Link>
                  <Link to="/profile" className="block text-xl font-black text-slate-900">Profile</Link>
                  <button onClick={signOut} className="block text-xl font-black text-red-500">Sign Out</button>
                </>
              ) : (
                <button onClick={signIn} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black">Sign In</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const { loading } = useAuth();

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-bold text-slate-400 uppercase tracking-widest text-sm animate-pulse text-center px-4">Initializing Nexus...</p>
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/post-job" element={<PostJobPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
