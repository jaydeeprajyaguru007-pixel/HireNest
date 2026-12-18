import React, { useEffect, useState } from 'react';
import NavBar from './shared/NavBar';
import { Footer } from './shared/Footer';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ArrowLeft, Briefcase, Calendar, CheckCircle2, Clock, IndianRupee, MapPin, Users } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';
import { setSingleJob } from '@/redux/jobSlice';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constants';

const getInitials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('') || 'C';

export const JobDescription = () => {
    const { id: jobId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);

    const isInitiallyApplied = Array.isArray(singleJob?.applications)
        ? singleJob.applications.some(application => application.applicant === user?._id)
        : false;
    const [isApplied, setIsApplied] = useState(isInitiallyApplied);
    const [applying, setApplying] = useState(false);

    const applyJobHandler = async () => {
        if (!user) {
            toast.error("Please login to apply for this job.");
            navigate("/login");
            return;
        }
        try {
            setApplying(true);
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedSingleJob = {
                    ...singleJob,
                    applications: [...(singleJob.applications || []), { applicant: user?._id }],
                };
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setApplying(false);
        }
    };

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(
                        Array.isArray(res.data.job.applications)
                            ? res.data.job.applications.some(app => app.applicant === user?._id)
                            : false
                    );
                }
            } catch (error) {
                console.log(error.response?.data || error.message);
                toast.error(error.response?.data?.message || "Something went wrong");
            }
        };
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    const postedDate = singleJob?.createdAt
        ? new Date(singleJob.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
        : '—';

    const requirementsList = Array.isArray(singleJob?.requirements)
        ? singleJob.requirements.filter(Boolean)
        : typeof singleJob?.requirements === 'string'
            ? singleJob.requirements.split(',').map((r) => r.trim()).filter(Boolean)
            : [];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <NavBar />

            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-700 mb-6 cursor-pointer transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to jobs
                </button>

                {/* Header card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="flex items-start gap-4">
                            <Avatar className="h-14 w-14 rounded-2xl border border-slate-200 shrink-0">
                                <AvatarImage src={singleJob?.company?.logo || undefined} alt={singleJob?.company?.name} className="object-cover" />
                                <AvatarFallback className="rounded-2xl bg-indigo-50 text-indigo-700 font-bold text-lg">
                                    {getInitials(singleJob?.company?.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                                    {singleJob?.title}
                                </h1>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 mt-1.5">
                                    <span className="font-semibold text-indigo-700">{singleJob?.company?.name}</span>
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        {singleJob?.location || 'Remote'}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        Posted {postedDate}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-4">
                                    <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-0 font-medium">
                                        {singleJob?.position} {singleJob?.position === 1 ? 'Opening' : 'Openings'}
                                    </Badge>
                                    <Badge className="bg-sky-50 text-sky-700 hover:bg-sky-50 border-0 font-medium">
                                        {singleJob?.jobType}
                                    </Badge>
                                    <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0 font-medium">
                                        {singleJob?.salary}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={isApplied ? undefined : applyJobHandler}
                            disabled={isApplied || applying}
                            size="lg"
                            className={`rounded-xl px-7 shrink-0 font-semibold ${
                                isApplied
                                    ? 'bg-emerald-600 hover:bg-emerald-600 text-white cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/20 cursor-pointer'
                            }`}
                        >
                            {isApplied ? (
                                <>
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Already Applied
                                </>
                            ) : applying ? 'Applying...' : 'Apply Now'}
                        </Button>
                    </div>
                </div>

                {/* Content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
                            <h2 className="text-lg font-bold text-slate-900 mb-3">Job Description</h2>
                            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                                {singleJob?.description}
                            </p>

                            {requirementsList.length > 0 && (
                                <div className="mt-6 pt-6 border-t border-slate-100">
                                    <h3 className="text-base font-bold text-slate-900 mb-3">Requirements & Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {requirementsList.map((req, idx) => (
                                            <Badge key={idx} variant="secondary" className="bg-slate-100 text-slate-700 border-0 font-medium px-3 py-1">
                                                {req}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <aside className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs lg:sticky lg:top-24">
                        <h2 className="text-base font-bold text-slate-900 mb-4">Job Overview</h2>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <Briefcase className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-slate-500 text-xs">Role</p>
                                    <p className="font-medium text-slate-900">{singleJob?.title || '—'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-slate-500 text-xs">Experience</p>
                                    <p className="font-medium text-slate-900">{singleJob?.experience || singleJob?.experienceLevel || '—'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <IndianRupee className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-slate-500 text-xs">Compensation</p>
                                    <p className="font-medium text-slate-900">{singleJob?.salary || '—'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-slate-500 text-xs">Location</p>
                                    <p className="font-medium text-slate-900">{singleJob?.location || '—'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Users className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-slate-500 text-xs">Total Applicants</p>
                                    <p className="font-medium text-slate-900">
                                        {Array.isArray(singleJob?.applications) ? singleJob.applications.length : 0}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
};
