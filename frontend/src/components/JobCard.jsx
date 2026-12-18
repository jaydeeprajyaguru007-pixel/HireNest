import React, { useState } from 'react';
import { Button } from './ui/button';
import { Bookmark, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'C';

export const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const daysAgoFunction = (mongodbTime) => {
    if (!mongodbTime) return 0;
    const createdTime = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdTime;
    return Math.floor(timeDifference / (60 * 60 * 24 * 1000));
  };

  const daysAgo = daysAgoFunction(job?.createdAt);

  const toggleSave = () => {
    setSaved((prev) => {
      toast.success(!prev ? 'Saved for later' : 'Removed from saved');
      return !prev;
    });
  };

  return (
    <div className="group flex flex-col justify-between bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-900/5 p-5 rounded-2xl transition-all duration-200 h-full">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
            {daysAgo > 0 ? `${daysAgo}d ago` : 'Today'}
          </span>
          <button
            type="button"
            onClick={toggleSave}
            aria-label="Save job"
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              saved
                ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                : 'border-transparent text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-indigo-600' : ''}`} />
          </button>
        </div>

        <div className="flex items-center gap-3.5 mt-4">
          <Avatar className="w-11 h-11 rounded-xl border border-slate-200 shrink-0">
            <AvatarImage
              src={job?.company?.logo || undefined}
              alt={job?.company?.name || 'Company Logo'}
              className="object-cover"
            />
            <AvatarFallback className="rounded-xl bg-indigo-50 text-indigo-700 font-bold text-sm">
              {getInitials(job?.company?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h2 className="font-semibold text-sm text-slate-900 truncate">
              {job?.company?.name || 'Company'}
            </h2>
            <p className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{job?.location || 'Remote'}</span>
            </p>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">
            {job?.title}
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
            {job?.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-0 font-medium">
            {job?.position} {job?.position === 1 ? 'Position' : 'Positions'}
          </Badge>
          <Badge className="bg-sky-50 text-sky-700 hover:bg-sky-50 border-0 font-medium">
            {job?.jobType}
          </Badge>
          <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0 font-medium">
            {job?.salary}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-slate-100">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          View Details
        </Button>
        <Button
          variant="outline"
          onClick={toggleSave}
          className="border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 cursor-pointer"
        >
          {saved ? 'Saved' : 'Save'}
        </Button>
      </div>
    </div>
  );
};
