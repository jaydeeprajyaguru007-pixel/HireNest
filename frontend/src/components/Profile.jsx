import React, { useEffect, useState } from 'react'
import NavBar from './shared/NavBar'
import { Footer } from './shared/Footer'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Briefcase, Building2, Contact, LogOut, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from '@radix-ui/react-label'
import { AppliedJobsTable } from './AppliedJobsTable'
import { UpdateProfile } from './UpdateProfile'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGetAppliedJobs } from '@/hook/useGetAppliedJobs'
import { useLogout } from '@/hook/useLogout'

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'U'

export const Profile = () => {
  useGetAppliedJobs()
  const [open, setOpen] = useState(false)
  const { user } = useSelector((store) => store.auth)
  const navigate = useNavigate()
  const logoutHandler = useLogout()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  if (!user) return null

  const isResume = Boolean(user?.profile?.resume)
  const isStudent = user?.role === 'Student'

  return (
    <div className='min-h-screen flex flex-col bg-slate-50'>
      <NavBar />

      <main className='flex-1 px-4 py-8'>
        <div className='max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs'>
          <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4'>
            <div className='flex items-center gap-5'>
              <Avatar className='h-20 w-20 border border-slate-200'>
                <AvatarImage
                  src={user?.profile?.profilePhoto || undefined}
                  alt={user?.fullName || 'Profile'}
                  className='object-cover'
                />
                <AvatarFallback className='bg-indigo-50 text-indigo-700 text-2xl font-bold'>
                  {getInitials(user?.fullName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className='flex items-center gap-2 flex-wrap'>
                  <h1 className='text-2xl font-bold text-slate-900'>{user?.fullName}</h1>
                  <Badge className='bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-0 font-medium'>
                    {user?.role}
                  </Badge>
                </div>
                <p className='text-slate-600 text-sm mt-1'>
                  {user?.profile?.bio || 'No bio added yet.'}
                </p>
              </div>
            </div>

            <div className='flex items-center gap-2.5'>
              <Button onClick={() => setOpen(true)} variant='outline' className='gap-2 border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer'>
                <Pen className='w-4 h-4' />
                Edit Profile
              </Button>
              <Button
                onClick={logoutHandler}
                variant='outline'
                className='gap-2 border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer'
              >
                <LogOut className='w-4 h-4' />
                Logout
              </Button>
            </div>
          </div>

          <div className='border-t border-slate-100 my-6 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700'>
            <div className='flex items-center gap-3'>
              <Mail className='w-5 h-5 text-indigo-600' />
              <span>{user?.email || 'NA'}</span>
            </div>
            <div className='flex items-center gap-3'>
              <Contact className='w-5 h-5 text-indigo-600' />
              <span>{user?.phoneNumber || 'NA'}</span>
            </div>
          </div>

          {isStudent && (
            <>
              <div className='border-t border-gray-100 pt-6'>
                <h2 className='text-base font-semibold text-gray-900 mb-3'>Skills</h2>
                <div className='flex items-center flex-wrap gap-2'>
                  {user?.profile?.skills?.length ? (
                    user.profile.skills.map((item, index) => (
                      <Badge key={index} variant='secondary'>
                        {item}
                      </Badge>
                    ))
                  ) : (
                    <span className='text-sm text-gray-500'>No skills added yet.</span>
                  )}
                </div>
              </div>

              <div className='border-t border-gray-100 mt-6 pt-6'>
                <Label className='text-base font-semibold text-gray-900 block mb-2'>
                  Resume
                </Label>
                {isResume ? (
                  <a
                    target='_blank'
                    rel='noopener noreferrer'
                    href={user?.profile?.resume}
                    className='text-indigo-600 hover:underline text-sm font-medium'
                  >
                    {user?.profile?.resumeOriginalName || 'View Resume'}
                  </a>
                ) : (
                  <span className='text-sm text-gray-500'>No resume uploaded yet.</span>
                )}
              </div>
            </>
          )}
        </div>

        {isStudent ? (
          <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-6 p-8 shadow-sm'>
            <h2 className='text-xl font-bold mb-4 text-gray-900'>Applied Jobs</h2>
            <AppliedJobsTable />
          </div>
        ) : (
          <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-6 p-8 shadow-sm'>
            <h2 className='text-xl font-bold mb-4 text-gray-900'>Quick Actions</h2>
            <div className='flex flex-wrap gap-3'>
              <Link to='/admin/companies'>
                <Button variant='outline' className='gap-2'>
                  <Building2 className='w-4 h-4' />
                  Manage Companies
                </Button>
              </Link>
              <Link to='/admin/jobs'>
                <Button variant='outline' className='gap-2'>
                  <Briefcase className='w-4 h-4' />
                  Manage Jobs
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <UpdateProfile setOpen={setOpen} open={open} />
    </div>
  )
}
