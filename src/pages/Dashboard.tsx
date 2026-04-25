import React, { useEffect, useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { applicationService, jobService } from '../lib/dataService';
import { Job, Application } from '../types';
import { Card, Button, Badge } from '../components/UI';
import { 
  Building2, 
  User, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  MoreHorizontal,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardPage() {
  const { profile } = useAuth();
  const isRecruiter = profile?.role === 'recruiter';

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {profile?.displayName || 'User'}</h1>
        <p className="text-slate-500 mt-1">Manage your {isRecruiter ? 'job postings and applicants' : 'job applications'} from one place.</p>
      </header>

      {isRecruiter ? <RecruiterDashboard /> : <SeekerDashboard />}
    </div>
  );
}

function SeekerDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      applicationService.getApplicationsBySeeker(user.uid).then(data => {
        setApplications(data);
        setLoading(false);
      });
    }
  }, [user]);

  const stats = [
    { label: 'Total Applied', value: applications.length, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Rejected', value: applications.filter(a => a.status === 'rejected').length, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={stat.bg + " p-3 rounded-xl"}>
              <stat.icon className={stat.color + " h-6 w-6"} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Your Applications</h2>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">View all</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 italic text-slate-400 text-sm">
                <th className="pb-4 font-medium">Job Title</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Applied Date</th>
                <th className="pb-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {applications.map((app) => (
                <tr key={app.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 font-semibold text-slate-900">Project Manager</td>
                  <td className="py-4">
                    <Badge variant={app.status === 'shortlisted' ? 'success' : app.status === 'rejected' ? 'danger' : 'info'}>
                      {app.status}
                    </Badge>
                  </td>
                  <td className="py-4 text-sm text-slate-500">
                    {app.appliedAt ? formatDistanceToNow(app.appliedAt) + ' ago' : 'Recently'}
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && applications.length === 0 && (
            <div className="py-12 text-center text-slate-400">
              No applications found. <Link to="/jobs" className="text-blue-600 font-bold underline">Start applying!</Link>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      jobService.getJobsByRecruiter(user.uid).then(data => {
        setJobs(data);
        setLoading(false);
      });
    }
  }, [user]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Your Active Listings</h2>
        <Link to="/post-job">
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" /> Post New Job
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className="group hover:border-blue-200 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                <p className="text-sm text-slate-500">{job.location} • {job.type}</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center">
                    <User className="h-4 w-4 text-slate-400" />
                  </div>
                ))}
                <div className="h-8 w-8 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-600">
                  +12
                </div>
              </div>
              <Link to={`/dashboard/jobs/${job.id}`}>
                <Button variant="outline" size="sm" className="gap-1">
                  View Applicants <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
        {!loading && jobs.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <Building2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium text-slate-600">You haven't posted any jobs yet.</p>
            <Link to="/post-job">
              <Button variant="ghost" className="mt-2">Create your first listing</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
