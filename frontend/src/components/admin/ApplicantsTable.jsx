import React from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Badge } from '../ui/badge';
import { Check, MoreHorizontal, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constants';
import { toast } from 'sonner';
import { setApplicants } from '@/redux/applicationSlice';

const shortListingStatus = ["Accepted", "Rejected"];

const statusStyles = {
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rejected: "bg-rose-50 text-rose-700 border-rose-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
};

export const ApplicantsTable = () => {
    const { applicants } = useSelector(store => store.application);
    const dispatch = useDispatch();

    const statusHandler = async (status, id) => {
        try {
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${id}/update`,
                { status },
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success(res.data.message);
                const updatedApplications = (applicants?.applications || []).map((app) =>
                    app._id === id ? { ...app, status: status.toLowerCase() } : app
                );
                dispatch(setApplicants({ ...applicants, applications: updatedApplications }));
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    const list = applicants?.applications || [];

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption className="text-slate-500">A list of recent applied candidates</TableCaption>
                <TableHeader>
                    <TableRow className="border-slate-200 hover:bg-transparent">
                        <TableHead className="text-slate-500 font-semibold">Full Name</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Email</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Contact</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Resume</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Applied Date</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Status</TableHead>
                        <TableHead className="text-right text-slate-500 font-semibold">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {list.length > 0 ? list.map((item) => {
                        const status = (item?.status || "pending").toLowerCase();
                        return (
                            <TableRow key={item?._id} className="border-slate-100 hover:bg-slate-50/70">
                                <TableCell className="font-medium text-slate-900">{item?.applicant?.fullName || '—'}</TableCell>
                                <TableCell className="text-slate-600">{item?.applicant?.email || '—'}</TableCell>
                                <TableCell className="text-slate-600">{item?.applicant?.phoneNumber || '—'}</TableCell>
                                <TableCell>
                                    {item?.applicant?.profile?.resume ? (
                                        <a
                                            href={item.applicant.profile.resume}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-indigo-600 hover:underline text-sm font-medium"
                                        >
                                            {item?.applicant?.profile?.resumeOriginalName || 'View Resume'}
                                        </a>
                                    ) : (
                                        <span className="text-slate-400 text-sm">NA</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-slate-600">
                                    {item?.createdAt?.split("T")[0] || '—'}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={`capitalize font-medium ${statusStyles[status] || statusStyles.pending}`}>
                                        {status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <button type="button" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </PopoverTrigger>
                                        <PopoverContent align="end" className="w-36 p-1.5 rounded-xl">
                                            {shortListingStatus.map((statusOption) => (
                                                <button
                                                    key={statusOption}
                                                    type="button"
                                                    onClick={() => statusHandler(statusOption, item?._id)}
                                                    className={`flex items-center gap-2 w-full px-2.5 py-2 text-sm rounded-lg cursor-pointer transition-colors ${
                                                        statusOption === "Accepted"
                                                            ? "text-emerald-700 hover:bg-emerald-50"
                                                            : "text-rose-600 hover:bg-rose-50"
                                                    }`}
                                                >
                                                    {statusOption === "Accepted" ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                                                    {statusOption}
                                                </button>
                                            ))}
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>
                        );
                    }) : (
                        <TableRow>
                            <TableCell colSpan={7} className="text-center text-slate-500 py-8">
                                No candidates have applied for this job yet.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};
