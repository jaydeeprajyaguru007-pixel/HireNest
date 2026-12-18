import React from 'react';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getInitials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('') || 'C';

export const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/description/${job?._id}`)}
            className="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-900/5 transition-all duration-200 cursor-pointer"
        >
            <div>
                <div className="flex items-center gap-3.5 mb-4">
                    <Avatar className="h-11 w-11 rounded-xl border border-slate-200 shrink-0">
                        <AvatarImage src={job?.company?.logo || undefined} alt={job?.company?.name} className="object-cover" />
                        <AvatarFallback className="rounded-xl bg-indigo-50 text-indigo-700 font-bold text-sm">
                            {getInitials(job?.company?.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                            {job?.company?.name || 'Company'}
                        </h3>
                        <p className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="truncate">{job?.location || 'Remote'}</span>
                        </p>
                    </div>
                </div>

                <h4 className="font-bold text-lg text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">
                    {job?.title}
                </h4>
                <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {job?.description}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-slate-100">
                <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-0 font-medium">
                    {job?.position} {job?.position === 1 ? 'Opening' : 'Openings'}
                </Badge>
                <Badge className="bg-sky-50 text-sky-700 hover:bg-sky-50 border-0 font-medium">
                    {job?.jobType}
                </Badge>
                <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0 font-medium">
                    {job?.salary}
                </Badge>
            </div>
        </div>
    );
};
