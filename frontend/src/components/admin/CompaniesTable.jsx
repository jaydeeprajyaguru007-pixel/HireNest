import React, { useEffect, useState } from 'react';
import { Table, TableCaption, TableHead, TableHeader, TableBody, TableRow, TableCell } from '../ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Edit2, MoreHorizontal } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const getInitials = (name = '') =>
    name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || 'C';

export const CompaniesTable = () => {
    const { companies = [], searchCompanyByText = "" } = useSelector(store => store.company);
    const [filterCompany, setFilterCompany] = useState(companies);
    const navigate = useNavigate();

    useEffect(() => {
        const filteredCompany = companies.filter((company) => {
            if (!searchCompanyByText) return true;
            return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
        });
        setFilterCompany(filteredCompany);
    }, [companies, searchCompanyByText]);

    if (companies.length === 0) {
        return (
            <div className="py-10 text-center text-slate-500">
                You haven't registered any companies yet.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption className="text-slate-500">A list of your registered companies</TableCaption>

                <TableHeader>
                    <TableRow className="border-slate-200 hover:bg-transparent">
                        <TableHead className="text-slate-500 font-semibold">Logo</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Name</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Location</TableHead>
                        <TableHead className="text-slate-500 font-semibold">Date</TableHead>
                        <TableHead className="text-right text-slate-500 font-semibold">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {filterCompany.map((company) => (
                        <TableRow key={company._id} className="border-slate-100 hover:bg-slate-50/70">
                            <TableCell>
                                <Avatar className="w-9 h-9 rounded-lg border border-slate-200">
                                    <AvatarImage
                                        src={company.logo || undefined}
                                        alt={`${company.name} logo`}
                                        className="object-cover"
                                    />
                                    <AvatarFallback className="rounded-lg bg-indigo-50 text-indigo-700 font-semibold text-xs">
                                        {getInitials(company.name)}
                                    </AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-medium text-slate-900">{company.name}</TableCell>
                            <TableCell className="text-slate-600">{company.location || '—'}</TableCell>
                            <TableCell className="text-slate-600">{new Date(company.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button type="button" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent align="end" className="w-32 p-1.5 rounded-xl">
                                        <button
                                            type="button"
                                            className="flex items-center gap-2 w-full px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                                            onClick={() => navigate(`/admin/companies/${company._id}`)}
                                        >
                                            <Edit2 className="h-4 w-4" />
                                            <span>Edit</span>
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
