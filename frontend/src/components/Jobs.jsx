import React, { useMemo, useState } from 'react';
import NavBar from './shared/NavBar';
import { FilterCards } from './FilterCards';
import { JobCard } from './JobCard';
import { Footer } from './shared/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Briefcase, X } from 'lucide-react';
import { Button } from './ui/button';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useGetAllJobs } from '@/hook/useGetAllJobs';
import { EMPTY_FILTERS } from '@/utils/jobOptions';

export const Jobs = () => {
  useGetAllJobs();
  const { allJobs = [], searchedQuery } = useSelector(store => store.job);
  const [selectedFilters, setSelectedFilters] = useState(EMPTY_FILTERS);
  const dispatch = useDispatch();

  const handleToggleFilter = (groupKey, value) => {
    setSelectedFilters((prev) => {
      const current = prev[groupKey] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [groupKey]: exists
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  const handleClearFilters = () => {
    setSelectedFilters(EMPTY_FILTERS);
    if (searchedQuery) dispatch(setSearchedQuery(''));
  };

  const filterJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const q = (searchedQuery || '').trim().toLowerCase();
      if (q) {
        const matchesQuery =
          job?.title?.toLowerCase().includes(q) ||
          job?.description?.toLowerCase().includes(q) ||
          job?.location?.toLowerCase().includes(q) ||
          job?.jobType?.toLowerCase().includes(q) ||
          job?.company?.name?.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (selectedFilters.location.length > 0) {
        const loc = (job?.location || '').toLowerCase();
        if (!selectedFilters.location.some((l) => loc === l.toLowerCase() || loc.includes(l.toLowerCase()))) {
          return false;
        }
      }

      if (selectedFilters.industry.length > 0) {
        const title = (job?.title || '').toLowerCase();
        if (!selectedFilters.industry.some((ind) => title === ind.toLowerCase() || title.includes(ind.toLowerCase()))) {
          return false;
        }
      }

      if (selectedFilters.jobType.length > 0) {
        const jt = (job?.jobType || '').toLowerCase();
        if (!selectedFilters.jobType.some((t) => jt === t.toLowerCase())) {
          return false;
        }
      }

      if (selectedFilters.experience.length > 0) {
        const exp = (job?.experience || job?.experienceLevel || '').toLowerCase();
        if (!selectedFilters.experience.some((e) => exp === e.toLowerCase())) {
          return false;
        }
      }

      return true;
    });
  }, [allJobs, searchedQuery, selectedFilters]);

  const activeChips = Object.entries(selectedFilters).flatMap(([key, values]) =>
    values.map((value) => ({ key, value }))
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Find Jobs</h1>
            <p className="text-sm text-slate-500 mt-1">
              Showing <span className="font-semibold text-slate-900">{filterJobs.length}</span>{' '}
              open {filterJobs.length === 1 ? 'position' : 'positions'}
              {searchedQuery ? ` for "${searchedQuery}"` : ''}
            </p>
          </div>
          {(activeChips.length > 0 || searchedQuery) && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
              className="w-fit border-slate-200 cursor-pointer"
            >
              Reset All Filters
            </Button>
          )}
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {activeChips.map(({ key, value }) => (
              <button
                key={`${key}-${value}`}
                type="button"
                onClick={() => handleToggleFilter(key, value)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium hover:bg-indigo-100 cursor-pointer transition-colors"
              >
                {value}
                <X className="h-3 w-3" />
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24">
            <FilterCards
              selectedFilters={selectedFilters}
              onToggleFilter={handleToggleFilter}
              onClearFilters={handleClearFilters}
            />
          </div>

          <div className="flex-1 w-full">
            {Array.isArray(filterJobs) && filterJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filterJobs.map((job, idx) => (
                  <motion.div
                    key={job._id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.25) }}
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
                <h2 className="text-lg font-semibold text-slate-900">No matching jobs found</h2>
                <p className="text-sm text-slate-500 mt-1 mb-5">
                  Try removing some filters to see more open positions.
                </p>
                {(activeChips.length > 0 || searchedQuery) && (
                  <Button
                    type="button"
                    onClick={handleClearFilters}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                  >
                    Clear All Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
