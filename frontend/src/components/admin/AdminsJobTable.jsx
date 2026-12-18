import React, { useEffect, useState } from 'react';
import { Table, TableCaption, TableHead, TableHeader, TableBody, TableRow, TableCell } from '../ui/table';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Edit2, Eye, MoreHorizontal } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export const AdminsJobTable = () => {
    const { searchJobByText = "", allAdminJobs = [] } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allAdminJobs);
    const navigate = useNavigate();

    useEffect(() => {
        const filteredJobs = allAdminJobs.filter((job) => {
            if (!searchJobByText) return true;
            const q = searchJobByText.toLowerCase();
            return (
                job?.company?.name?.toLowerCase().includes(q) ||
                job?.title?.toLowerCase().includes(q)
            );
        });
        setFilterJobs(filteredJobs);
    }, [allAdminJobs, searchJobByText]);

    if (allAdminJobs.length === 0) {
        return (
            <div className="py-10 text-center text-slate-500">
                You haven't posted any job yet.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption className="text-slate-500">A list of your posted jobs</TableCaption>

                <TableHeader>
                    <TableRow className="border-slate-200 hover:bg-transparent">
                        <TableHead className="text-slate-500 font-semibold">Company Name</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Role</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Location</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Date</TableHead>
                        <TableHead className="text-right text-slate-500 font-semibold">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {filterJobs.map((job) => (
                        <TableRow key={job._id} className="border-slate-100 hover:bg-slate-50/70">
                            <TableCell className="font-medium text-slate-900">{job?.company?.name}</TableCell>
                            <TableCell className="text-slate-700">{job?.title}</TableCell>
                            <TableCell className="text-slate-600">{job?.location}</TableCell>
                            <TableCell className="text-slate-600">{new Date(job?.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button type="button" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent align="end" className="w-40 p-1.5 rounded-xl">
                                        <button
                                            type="button"
                                            className="flex items-center gap-2 w-full px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                                            onClick={() => navigate(`/admin/jobs/${job?._id}`)}
                                        >
                                            <Edit2 className="h-4 w-4" />
                                            <span>Edit Job</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="flex items-center gap-2 w-full px-2.5 py-2 text-sm text-indigo-700 hover:bg-indigo-50 rounded-lg cursor-pointer"
                                            onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                        >
                                            <Eye className="h-4 w-4" />
                                            <span>Applicants</span>
                                        </button>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};
