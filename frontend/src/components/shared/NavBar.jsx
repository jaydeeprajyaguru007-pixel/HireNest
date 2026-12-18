import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar.jsx";
import { Button } from "../ui/button.jsx";
import { Briefcase, LogOut, User2 } from "lucide-react";
import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLogout } from '@/hook/useLogout.jsx';

const getInitials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('') || 'U';

export default function NavBar() {
    const { user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const location = useLocation();
    const logoutHandler = useLogout();

    const navLinks = user?.role === 'Recruiter'
        ? [
            { to: '/admin/companies', label: 'Companies' },
            { to: '/admin/jobs', label: 'Jobs' },
        ]
        : [
            { to: '/', label: 'Home' },
            { to: '/jobs', label: 'Find Jobs' },
            { to: '/browse', label: 'Browse' },
        ];

    return (
        <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
            <div className="flex items-center justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16">
                {/* Brand */}
                <Link to={user?.role === 'Recruiter' ? '/admin/companies' : '/'} className="flex items-center gap-2.5 group">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 group-hover:bg-indigo-700 transition-colors">
                        <Briefcase className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        Hire<span className="text-indigo-600">Nest</span>
                    </span>
                </Link>

                {/* Navigation & Actions */}
                <div className="flex items-center gap-6 md:gap-8">
                    <nav className="hidden sm:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.to;
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {!user ? (
                        <div className="flex items-center gap-2.5">
                            <Link to="/login">
                                <Button variant="ghost" className="text-slate-700 hover:text-slate-900 hover:bg-slate-100">
                                    Login
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/20">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2.5">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <button type="button" className="rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500/40 cursor-pointer">
                                        <Avatar className="border border-slate-200 h-9 w-9">
                                            <AvatarImage src={user?.profile?.profilePhoto || undefined} alt="Profile" className="object-cover" />
                                            <AvatarFallback className="bg-indigo-50 text-indigo-700 text-sm font-semibold">
                                                {getInitials(user?.fullName)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </button>
                                </PopoverTrigger>
                                <PopoverContent align="end" className="w-64 p-2 rounded-xl border-slate-200 shadow-lg">
                                    <div className="flex items-center gap-3 p-2.5 border-b border-slate-100">
                                        <Avatar
                                            className="cursor-pointer border border-slate-200 h-10 w-10"
                                            onClick={() => navigate('/profile')}
                                        >
                                            <AvatarImage src={user?.profile?.profilePhoto || undefined} alt="Profile" className="object-cover" />
                                            <AvatarFallback className="bg-indigo-50 text-indigo-700 font-semibold">
                                                {getInitials(user?.fullName)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <h4 className="font-semibold text-sm text-slate-900 truncate">{user?.fullName}</h4>
                                            <p className="text-xs text-slate-500 truncate">{user?.profile?.bio || user?.role}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-0.5 pt-1.5">
                                        <Link
                                            to="/profile"
                                            className="flex items-center gap-2.5 px-2.5 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                                        >
                                            <User2 className="w-4 h-4 text-slate-500" />
                                            View Profile
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={logoutHandler}
                                            className="flex items-center gap-2.5 px-2.5 py-2 text-sm font-medium rounded-lg hover:bg-rose-50 text-rose-600 w-full text-left cursor-pointer transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={logoutHandler}
                                className="hidden sm:inline-flex gap-1.5 border-slate-200 text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            >
                                <LogOut className="w-3.5 h-3.5" />
                                Logout
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
