import React, {useState } from 'react'
import NavBar from '../shared/NavBar'
import { Label } from '@radix-ui/react-label'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constants'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'

export const CreateCompany = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch() ;
  const [companyName, setCompanyName] = useState('');
 

  const registerNewCompany = async () => {
     if (!companyName.trim()) {
    toast.error("Please enter a company name.");
    return;
  }
    try {
      const res = await axios.post(`${COMPANY_API_END_POINT}/register`, {companyName},
        {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true
        });
        console.log(res?.data?.success) ;
      if (res?.data?.success) {
        dispatch(setSingleCompany(res?.data?.company)) ;
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
      
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <div className='min-h-screen flex flex-col bg-slate-50'>
      <NavBar />
      <main className='flex-1 max-w-2xl w-full mx-auto px-4 py-12'>
        <div className='bg-white border border-slate-200 rounded-2xl p-8 shadow-xs'>
          <div className='mb-6'>
            <h1 className='text-2xl font-bold text-slate-900'>Your Company Name</h1>
            <p className='text-sm text-slate-500 mt-1'>What should we call your company? You can change it later.</p>
          </div>
          <Label className='text-sm font-medium text-slate-700'>Company Name</Label>
          <Input
            type="text"
            name="companyName"
            className="mt-2"
            placeholder="Google, Rubrik, Meta, etc."
            onChange={(e) => setCompanyName(e.target.value)}
          />

          <div className='flex items-center gap-2.5 mt-7 justify-end'>
            <Button variant="outline" onClick={() => navigate("/admin/companies")} className="cursor-pointer">Cancel</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer" onClick={registerNewCompany}>Continue</Button>
          </div>
        </div>
      </main>
    </div>
  )
}
