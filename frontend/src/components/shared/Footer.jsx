import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Briefcase } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useLogout } from '@/hook/useLogout.jsx';

export const Footer = () => {
  const { user } = useSelector((store) => store.auth);
  const logoutHandler = useLogout();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Briefcase className="h-4 w-4" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Hire<span className="text-indigo-400">Nest</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Find jobs. Hire faster. Explore open roles, connect with recruiters, and grow your career.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Quick Links</h2>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            {user?.role === 'Recruiter' ? (
              <>
                <li><Link to="/admin/companies" className="hover:text-white transition-colors">Companies</Link></li>
                <li><Link to="/admin/jobs" className="hover:text-white transition-colors">Jobs</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/jobs" className="hover:text-white transition-colors">Find Jobs</Link></li>
                <li><Link to="/browse" className="hover:text-white transition-colors">Browse</Link></li>
              </>
            )}
            {user ? (
              <>
                <li><Link to="/profile" className="hover:text-white transition-colors">Profile</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={logoutHandler}
                    className="hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                <li><Link to="/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Popular Roles</h2>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/browse" className="hover:text-white transition-colors">Frontend Developer</Link></li>
            <li><Link to="/browse" className="hover:text-white transition-colors">Backend Developer</Link></li>
            <li><Link to="/browse" className="hover:text-white transition-colors">Data Scientist</Link></li>
            <li><Link to="/browse" className="hover:text-white transition-colors">UI/UX Designer</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Stay Connected</h2>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="GitHub" className="h-9 w-9 flex items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"><FaGithub /></a>
            <a href="#" aria-label="LinkedIn" className="h-9 w-9 flex items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"><FaLinkedin /></a>
            <a href="#" aria-label="Instagram" className="h-9 w-9 flex items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"><FaInstagram /></a>
            <a href="#" aria-label="Twitter" className="h-9 w-9 flex items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-5 text-center text-sm text-slate-400">
        Built with ❤️ by <span className="text-white font-medium">Jaydeep</span>
      </div>
    </footer>
  );
};
