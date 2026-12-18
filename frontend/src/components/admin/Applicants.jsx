import React, { useEffect } from 'react';
import NavBar from '../shared/NavBar';
import { ApplicantsTable } from './ApplicantsTable';
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constants';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { setApplicants } from '@/redux/applicationSlice';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';

export const Applicants = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { applicants } = useSelector(store => store.application);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(`${APPLICATION_API_END_POINT}/${id}/applicants`, { withCredentials: true });
        if (res.data.success) {
          dispatch(setApplicants(res.data.job));
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
        toast.error(error.response?.data?.message || "Something went wrong");
      }
    };
    fetchAllApplicants();
  }, [id, dispatch]);

  const count = applicants?.applications?.length || 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NavBar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigate("/admin/jobs")}
              className="gap-1.5 text-slate-600 hover:text-indigo-700 mb-2 px-0 hover:bg-transparent cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Jobs
            </Button>
            <h1 className="font-bold text-2xl text-slate-900">
              Applicants <span className="text-slate-500 font-normal">({count})</span>
            </h1>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <ApplicantsTable />
        </div>
      </main>
    </div>
  );
};
