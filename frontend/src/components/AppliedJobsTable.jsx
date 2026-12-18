import React from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { useSelector } from 'react-redux';

const statusStyles = {
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rejected: "bg-rose-50 text-rose-700 border-rose-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
};

export const AppliedJobsTable = () => {
    const { allAppliedJobs = [] } = useSelector(store => store.job);

    return (
        <div className='overflow-x-auto'>
            <Table>
                <TableCaption className='text-slate-500'>A list of your applied jobs</TableCaption>
                <TableHeader>
                    <TableRow className='border-slate-200 hover:bg-transparent'>
                        <TableHead className='text-slate-500 font-semibold'>Date</TableHead>
                        <TableHead className='text-slate-500 font-semibold'>Job Role</TableHead>
                        <TableHead className='text-slate-500 font-semibold'>Company</TableHead>
                        <TableHead className='text-slate-500 font-semibold'>Salary</TableHead>
                        <TableHead className='text-right text-slate-500 font-semibold'>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {allAppliedJobs.length ? (
                        allAppliedJobs.map((appliedJob) => {
                            const status = (appliedJob?.status || 'pending').toLowerCase();
                            return (
                                <TableRow key={appliedJob?._id} className='border-slate-100 hover:bg-slate-50/70'>
                                    <TableCell className='text-slate-600'>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                                    <TableCell className='font-medium text-slate-900'>{appliedJob?.job?.title}</TableCell>
                                    <TableCell className='text-slate-700'>{appliedJob?.job?.company?.name}</TableCell>
                                    <TableCell className='text-slate-700'>{appliedJob?.job?.salary}</TableCell>
                                    <TableCell className='text-right'>
                                        <Badge
                                            variant='outline'
                                            className={`capitalize font-medium ${statusStyles[status] || statusStyles.pending}`}
                                        >
                                            {status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            );
                        })
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className='text-center text-slate-500 py-8'>
                                You haven't applied for any job yet.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};
