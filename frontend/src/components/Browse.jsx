import React, { useEffect, useState } from 'react';
import NavBar from './shared/NavBar';
import { JobCard } from './JobCard';
import { Footer } from './shared/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useGetAllJobs } from '@/hook/useGetAllJobs';
import { motion } from 'framer-motion';
import { Briefcase, Search, X } from 'lucide-react';
import { Button } from './ui/button';

export const Browse = () => {
  useGetAllJobs();
  const { allJobs = [], searchedQuery } = useSelector(store => store.job);
  const [searchInput, setSearchInput] = useState(searchedQuery || "");
  const dispatch = useDispatch();

  useEffect(() => {
    setSearchInput(searchedQuery || "");
  }, [searchedQuery]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  const filteredJobs = searchedQuery
    ? allJobs.filter((job) => {
        const q = searchedQuery.toLowerCase();
        return (
          job?.title?.toLowerCase().includes(q) ||
          job?.description?.toLowerCase().includes(q) ||
          job?.location?.toLowerCase().includes(q) ||
          job?.jobType?.toLowerCase().includes(q) ||
          job?.company?.name?.toLowerCase().includes(q)
        );
      })
    : allJobs;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchedQuery(searchInput.trim()));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 shadow-xs">
          <h1 className="text-2xl font-bold text-slate-900">Browse Opportunities</h1>
          <p className="text-sm text-slate-500 mt-1">
            Search across all open roles by title, company, or location.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-4 flex items-center gap-2 max-w-2xl"
          >
            <div className="flex items-center flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500/15 transition-all">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search roles, companies, or cities..."
                className="w-full py-2.5 px-2.5 text-sm bg-transparent outline-none text-slate-900 placeholder:text-slate-400"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    dispatch(setSearchedQuery(""));
                  }}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-5 rounded-xl cursor-pointer">
              Search
            </Button>
          </form>
        </div>

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Search Results <span className="text-slate-500 font-normal">({filteredJobs.length})</span>
            {searchedQuery && (
              <span className="text-sm font-normal text-indigo-600 ml-2">
                for "{searchedQuery}"
              </span>
            )}
          </h2>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.25) }}
              >
                <JobCard job={job} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 py-16 px-6 text-center">
            <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No jobs found</h3>
            <p className="text-sm text-slate-500 mt-1">
              Try a broader keyword or clear your search.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
