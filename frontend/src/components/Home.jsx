import React, { useEffect } from 'react';
import NavBar from './shared/NavBar';
import { HeroSection } from './HeroSection';
import { CategoryCaraousel } from './CategoryCaraousel';
import { LatestJobs } from './LatestJobs';
import { Footer } from './shared/Footer';
import { useGetAllJobs } from '@/hook/useGetAllJobs';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, FileText, Search, Send } from 'lucide-react';
import { Button } from './ui/button';

export const Home = () => {
  const { user } = useSelector(store => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  useGetAllJobs();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NavBar />
      <main className="flex-1">
        <HeroSection />
        <CategoryCaraousel />
        <LatestJobs />

        {/* How it works band */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                How it works
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Get hired in 3 simple steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: FileText,
                  title: "1. Build your profile",
                  desc: "Add your skills, bio, and resume once so recruiters immediately see your strengths.",
                },
                {
                  icon: Search,
                  title: "2. Discover matching roles",
                  desc: "Filter open positions by role, location, job type, and salary to find the right fit.",
                },
                {
                  icon: Send,
                  title: "3. Apply & track status",
                  desc: "Apply in one click and follow every application update right from your profile.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 hover:border-indigo-200 transition-colors"
                  >
                    <div className="h-11 w-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            {!user && (
              <div className="mt-10 rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 text-indigo-100 text-xs font-medium mb-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Free for candidates & recruiters
                  </div>
                  <h3 className="text-xl font-bold">Ready to start your next chapter?</h3>
                </div>
                <Link to="/signup">
                  <Button className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-6 shadow-sm cursor-pointer">
                    Create Free Account
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
