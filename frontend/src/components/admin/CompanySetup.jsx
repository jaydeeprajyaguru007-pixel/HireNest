import React, { useEffect, useState } from 'react'
import NavBar from '../shared/NavBar'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Label } from '@radix-ui/react-label'
import { Input } from '../ui/input'
import { COMPANY_API_END_POINT } from '@/utils/constants'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { useGetCompanyById } from '@/hook/useGetCompanyById'

export const CompanySetup = () => {

  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const params = useParams();
  useGetCompanyById(params.id) ;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { singleCompany } = useSelector(store => store.company);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  }
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  }
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setLoading(true);
      const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      })
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
      console.log(input);
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
    finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    setInput({
      name: singleCompany.name || "",
      description: singleCompany.description || "",
      website: singleCompany.website || "",
      location: singleCompany.location || "",
      file: null,
    })
  }, [singleCompany])

  return (
    <div className='min-h-screen flex flex-col bg-slate-50'>
      <NavBar />
      <main className='flex-1 max-w-2xl w-full mx-auto px-4 py-10'>
        <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs'>
          <div className='flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100'>
            <Button type="button" variant="outline" size="sm" onClick={() => navigate("/admin/companies")} className="gap-1.5 cursor-pointer">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <h1 className='text-xl font-bold text-slate-900'>Company Setup</h1>
          </div>
          <form onSubmit={submitHandler} className='space-y-4'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div className='space-y-1.5'>
                <Label className='text-sm font-medium text-slate-700'>Company Name</Label>
                <Input type="text" name="name" value={input.name} onChange={changeEventHandler} />
              </div>
              <div className='space-y-1.5'>
                <Label className='text-sm font-medium text-slate-700'>Location</Label>
                <Input type="text" name="location" value={input.location} onChange={changeEventHandler} />
              </div>
            </div>
            <div className='space-y-1.5'>
              <Label className='text-sm font-medium text-slate-700'>Description</Label>
              <Input type="text" name="description" value={input.description} onChange={changeEventHandler} />
            </div>
            <div className='space-y-1.5'>
              <Label className='text-sm font-medium text-slate-700'>Website</Label>
              <Input type="text" name="website" value={input.website} onChange={changeEventHandler} placeholder="https://..." />
            </div>
            <div className='space-y-1.5'>
              <Label className='text-sm font-medium text-slate-700'>Logo</Label>
              <Input type="file" accept="image/*" onChange={changeFileHandler} className="cursor-pointer" />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-xl font-semibold mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                "Update Company"
              )}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
