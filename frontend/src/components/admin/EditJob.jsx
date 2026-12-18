import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import NavBar from "../shared/NavBar";
import axios from "axios";
import { toast } from "sonner";
import { JOB_API_END_POINT } from "@/utils/constants";
import { EXPERIENCE_LEVELS, INDUSTRIES, JOB_TYPES, LOCATIONS } from "@/utils/jobOptions";

const EditJob = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: 1,
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                    withCredentials: true,
                });

                if (response.data.success) {
                    const job = response.data.job;
                    setInput({
                        title: job?.title || "",
                        description: job?.description || "",
                        requirements: Array.isArray(job?.requirements)
                            ? job.requirements.join(", ")
                            : job?.requirements || "",
                        salary: job?.salary || "",
                        location: job?.location || "",
                        jobType: job?.jobType || "",
                        experience: job?.experience || job?.experienceLevel || "",
                        position: job?.position || 1,
                    });
                }
            } catch (error) {
                console.log(error);
                toast.error(error?.response?.data?.message || "Failed to load job");
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [jobId]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setUpdating(true);
            const response = await axios.put(
                `${JOB_API_END_POINT}/update/${jobId}`,
                input,
                { withCredentials: true }
            );

            if (response.data.success) {
                toast.success("Job updated successfully");
                navigate("/admin/jobs");
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Failed to update job");
        } finally {
            setUpdating(false);
        }
    };

    const selectClass =
        "w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500";

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col bg-slate-50">
                <NavBar />
                <div className="flex-1 flex justify-center items-center">
                    <p className="text-slate-500">Loading job details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <NavBar />

            <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
                    <div className="mb-6 pb-4 border-b border-slate-100">
                        <h1 className="text-2xl font-bold text-slate-900">Edit Job</h1>
                        <p className="text-slate-500 text-sm mt-1">
                            Update the details of your job posting.
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="title">Job Title (Industry / Role)</Label>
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

                        <div className="space-y-1.5">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                placeholder="Write a description for this position..."
                                className="w-full min-h-24 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-none"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="requirements">
                                Requirements <span className="text-slate-400 font-normal">(comma separated)</span>
                            </Label>
                            <textarea
                                id="requirements"
                                name="requirements"
                                value={input.requirements}
                                onChange={changeEventHandler}
                                placeholder="e.g. React.js, Node.js, MongoDB, REST APIs"
                                className="w-full min-h-20 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="salary">Salary</Label>
                                <Input
                                    id="salary"
                                    name="salary"
                                    type="text"
                                    value={input.salary}
                                    onChange={changeEventHandler}
                                    placeholder="e.g. 8-12 LPA"
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="location">Location</Label>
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
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="jobType">Job Type</Label>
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
                                <Label htmlFor="experience">Experience Level</Label>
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
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="position">Number of Positions</Label>
                            <Input
                                id="position"
                                name="position"
                                type="number"
                                min="1"
                                value={input.position}
                                onChange={changeEventHandler}
                                required
                            />
                        </div>

                        <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/admin/jobs")}
                                disabled={updating}
                                className="cursor-pointer"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={updating}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                            >
                                {updating ? "Updating..." : "Update Job"}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default EditJob;
