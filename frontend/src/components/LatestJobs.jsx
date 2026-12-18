import React from 'react';
import { LatestJobCards } from './LatestJobCards';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';

export const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job || {});

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 mb-1">
                        Open Positions
                    </p>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Latest Jobs Hiring Now
                    </h2>
                </div>
                <Link
                    to="/jobs"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                    View all jobs
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            {Array.isArray(allJobs) && allJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {allJobs.slice(0, 6).map((job) => (
                        <LatestJobCards key={job?._id} job={job} />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 py-14 px-6 text-center">
                    <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">No jobs posted yet</h3>
                    <p className="text-sm text-slate-500 mt-1">
                        New opportunities will appear here as soon as recruiters post them.
                    </p>
                </div>
            )}
        </section>
    );
};
