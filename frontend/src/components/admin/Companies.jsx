import React, { useEffect, useState } from 'react'
import NavBar from '../shared/NavBar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { CompaniesTable } from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import { useGetAllCompanies } from '@/hook/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'

export const Companies = () => {
  useGetAllCompanies() ;
  const navigate = useNavigate() ;
  const [input, setInput] = useState("") ;
  const dispatch = useDispatch() ;

  useEffect(() => {
    dispatch(setSearchCompanyByText(input)) ;
  }, [input])

  return (
    <div className='min-h-screen flex flex-col bg-slate-50'>
        <NavBar/>
        <main className='flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'>
            <div className='mb-6'>
                <h1 className='text-2xl font-bold text-slate-900'>Companies</h1>
                <p className='text-sm text-slate-500 mt-1'>Manage your registered companies and details.</p>
            </div>
            <div className='bg-white border border-slate-200 rounded-2xl p-6 shadow-xs'>
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5'>
                    <Input className="sm:w-72" placeholder="Filter by company name..." onChange={(e) => setInput(e.target.value)} />
                    <Button onClick={() => navigate("/admin/companies/create")} className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">New Company</Button>
                </div>
                <CompaniesTable/>
            </div>
        </main>
    </div>
  )
}
