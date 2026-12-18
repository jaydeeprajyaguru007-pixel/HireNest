import React, { useState } from 'react';
import NavBar from '../shared/NavBar';
import { Label } from '@radix-ui/react-label';
import { Input } from '../ui/input';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue, SelectItem } from '../ui/select';
import axios from 'axios';
import { JOB_API_END_POINT } from '@/utils/constants';
import { toast } from 'sonner';
import { EXPERIENCE_LEVELS, INDUSTRIES, JOB_TYPES, LOCATIONS } from '@/utils/jobOptions';

export const PostJob = () => {
    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: 1,
        companyId: "",
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { companies } = useSelector(store => store.company);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const setField = (name, value) => {
        setInput((prev) => ({ ...prev, [name]: value }));
    };

    const changeSelectHandler = (value) => {
        const selectedCompany = companies.find((company) => company._id === value);
        setField("companyId", selectedCompany?._id || "");
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!input.title || !input.location || !input.jobType || !input.experience || !input.companyId) {
            toast.error("Please select job title, location, job type, experience, and company.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });

            if (res?.data?.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const selectClass =
        "w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500";

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <NavBar />
            <main className="flex-1 flex items-start justify-center px-4 py-10">
                <form
                    onSubmit={submitHandler}
                    className="w-full max-w-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-5"
                >
                    <div className="pb-4 border-b border-slate-100">
                        <h1 className="text-2xl font-bold text-slate-900">Post a New Job</h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Choose a role from the approved industry list so candidates can filter accurately.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                                Job Title (Industry / Role)
                            </Label>
                            <select
                                id="title"
                                name="title"
                                value={input.title}
                                onChange={changeEventHandler}
                                className={selectClass}
                                required
                            >
                                <option value="">Select industry / job title</option>
                                {INDUSTRIES.map((role) => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                                Description
                            </Label>
                            <textarea
                                id="description"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                placeholder="Describe the role, responsibilities, and team..."
                                rows={3}
                                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-none"
                                required
                            />
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor="requirements" className="text-sm font-medium text-slate-700">
                                Requirements <span className="text-slate-400 font-normal">(comma separated)</span>
                            </Label>
                            <Input
                                id="requirements"
                                type="text"
                                name="requirements"
                                value={input.requirements}
                                onChange={changeEventHandler}
                                placeholder="e.g. React.js, Node.js, MongoDB, Tailwind CSS"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="salary" className="text-sm font-medium text-slate-700">Salary</Label>
                            <Input
                                id="salary"
                                type="text"
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                placeholder="e.g. 8-12 LPA"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="location" className="text-sm font-medium text-slate-700">Location</Label>
                            <select
                                id="location"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                className={selectClass}
                                required
                            >
                                <option value="">Select location</option>
                                {LOCATIONS.map((loc) => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="jobType" className="text-sm font-medium text-slate-700">Job Type</Label>
                            <select
                                id="jobType"
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                className={selectClass}
                                required
                            >
                                <option value="">Select job type</option>
                                {JOB_TYPES.map((jt) => (
                                    <option key={jt} value={jt}>{jt}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="experience" className="text-sm font-medium text-slate-700">Experience Level</Label>
                            <select
                                id="experience"
                                name="experience"
                                value={input.experience}
                                onChange={changeEventHandler}
                                className={selectClass}
                                required
                            >
                                <option value="">Select experience</option>
                                {EXPERIENCE_LEVELS.map((exp) => (
                                    <option key={exp} value={exp}>{exp}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="position" className="text-sm font-medium text-slate-700">No. of Positions</Label>
                            <Input
                                id="position"
                                type="number"
                                min={1}
                                name="position"
                                value={input.position}
                                onChange={changeEventHandler}
                                required
                            />
                        </div>

                        {companies.length > 0 && (
                            <div className="space-y-1.5">
                                <Label className="text-sm font-medium text-slate-700">Company</Label>
                                <Select onValueChange={changeSelectHandler}>
                                    <SelectTrigger className="w-full h-10">
                                        <SelectValue placeholder="Select a company" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {companies.map((company) => (
                                                <SelectItem key={company._id} value={company._id} className="cursor-pointer">
                                                    {company?.name}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={loading || companies.length === 0}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-xl font-semibold cursor-pointer"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                Posting...
                            </>
                        ) : (
                            "Post New Job"
                        )}
                    </Button>

                    {companies.length === 0 && (
                        <p className="text-xs font-medium text-center text-slate-500">
                            <span className="text-rose-600">*</span> Please register a company before posting a job.
                        </p>
                    )}
                </form>
            </main>
        </div>
    );
};
