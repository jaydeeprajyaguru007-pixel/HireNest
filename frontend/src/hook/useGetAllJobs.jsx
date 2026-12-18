import { useEffect } from 'react'
import { JOB_API_END_POINT } from '@/utils/constants'
import { useDispatch } from 'react-redux'
import { setAllJobs } from '@/redux/jobSlice';
import axios from "axios" ;
import { toast } from 'sonner';

export const useGetAllJobs = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        const fetchAllJobs = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                console.log(error.response?.data || error.message);
                toast.error(error.response?.data?.message || "Something went wrong");
            }
        }
        fetchAllJobs();
    }, [dispatch]);
}
