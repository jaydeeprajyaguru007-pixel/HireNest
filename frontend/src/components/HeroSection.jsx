import React, { useState } from 'react';
import { Button } from './ui/button';
import { Building2, Search, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const popularSearches = ["Frontend", "Backend", "Full Stack", "UI/UX", "Remote"];

export const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (value = query) => {
        dispatch(setSearchedQuery(value.trim()));
        navigate("/browse");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        searchJobHandler(query);
    };

    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 border-b border-slate-200/70">
            {/* Subtle background decoration */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-indigo-200/30 blur-3xl" />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 shadow-sm text-indigo-700 text-xs sm:text-sm font-medium mb-6">
                    <Sparkles className="h-3.5 w-3.5" />
                    Find Jobs. Hire Faster.
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                    Discover your next{" "}
                    <span className="bg-gradient-to-r from-indigo-600 to-sky-600 bg-clip-text text-transparent">
                        dream role
                    </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Browse verified openings, apply in seconds, and connect directly with hiring teams on HireNest.
                </p>

                {/* Responsive Search Bar */}
                <form
                    onSubmit={handleSubmit}
                    className="mt-8 max-w-2xl mx-auto flex items-center bg-white border border-slate-200 rounded-2xl p-1.5 shadow-lg shadow-slate-900/5 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all"
                >
                    <div className="flex items-center flex-1 pl-3 pr-2 gap-2.5">
                        <Search className="h-5 w-5 text-slate-400 shrink-0" />
                        <input
                            type="text"
                            value={query}
                            placeholder="Job title, skill, or location..."
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                        />
                    </div>
                    <Button
                        type="submit"
                        className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 sm:px-7 py-5 text-sm font-semibold shadow-sm cursor-pointer shrink-0"
                    >
                        Search Jobs
                    </Button>
                </form>

                {/* Quick search chips */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                    <span className="text-slate-500 mr-1">Popular:</span>
                    {popularSearches.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => searchJobHandler(tag)}
                            className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-colors cursor-pointer"
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Trust Highlights */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                    <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/80 border border-slate-200/80 px-4 py-3 text-sm text-slate-700">
                        <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span className="font-medium">Direct Company Listings</span>
                    </div>
                    <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/80 border border-slate-200/80 px-4 py-3 text-sm text-slate-700">
                        <Zap className="h-4 w-4 text-indigo-600 shrink-0" />
                        <span className="font-medium">One-Click Applications</span>
                    </div>
                    <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/80 border border-slate-200/80 px-4 py-3 text-sm text-slate-700">
                        <Building2 className="h-4 w-4 text-sky-600 shrink-0" />
                        <span className="font-medium">Real-Time Status Tracking</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
