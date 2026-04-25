import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobService, applicationService } from '../lib/dataService';
import { Job } from '../types';
import { useAuth } from '../lib/AuthContext';
import { Card, Button, Badge } from '../components/UI';
import { 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Clock, 
  ChevronLeft, 
  Send,
  Building2,
  Calendar,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile, signIn } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (id) {
      jobService.getJob(id).then(data => {
        setJob(data);
        setLoading(false);
      });
    }
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      signIn();
      return;
    }
    if (!job || !id) return;

    setApplying(true);
    try {
      // Mock resume URL - in a real app, user would upload to Firebase Storage
      const mockResume = "https://example.com/resume.pdf";
      await applicationService.applyToJob(id, user.uid, mockResume);
      setApplied(true);
    } catch (e) {
      console.error(e);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="pt-40 text-center text-slate-500">Loading job details...</div>;
  if (!job) return <div className="pt-40 text-center text-slate-500">Job not found.</div>;

  return (
    <div className="pt-24 pb-20 px-4 max-w-5xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium"
      >
        <ChevronLeft className="h-4 w-4" /> Back to Search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <main className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100">
                <Briefcase className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">{job.title}</h1>
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                   <Building2 className="h-4 w-4" /> {job.companyName}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 text-slate-600 px-4 py-2 bg-slate-50 rounded-xl">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-semibold">{job.location}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 px-4 py-2 bg-slate-50 rounded-xl">
                <Briefcase className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-semibold capitalize">{job.type}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 px-4 py-2 bg-slate-50 rounded-xl">
                <DollarSign className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-semibold">{job.salary}</span>
              </div>
            </div>
          </section>

          <Card className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Job Description</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </main>

        <aside className="space-y-6">
          <Card className="sticky top-24 border-blue-100 bg-blue-50/30">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Apply for this position</h3>
            <p className="text-sm text-slate-600 mb-6">
              Make sure your profile is updated before applying. Recruiters value complete profiles.
            </p>
            {applied ? (
              <div className="p-4 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-2 font-bold justify-center">
                <ShieldCheck className="h-5 w-5" /> Application Sent!
              </div>
            ) : (
              <Button 
                onClick={handleApply} 
                className="w-full h-14 text-lg gap-2" 
                loading={applying}
                disabled={profile?.role === 'recruiter'}
              >
                <Send className="h-5 w-5" /> Quick Apply
              </Button>
            )}
            {profile?.role === 'recruiter' && (
              <p className="text-xs text-center text-slate-400 mt-4 italic">
                Recruiters cannot apply for jobs.
              </p>
            )}
          </Card>

          <Card className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">About the Company</h3>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                <Building2 className="text-slate-400" />
              </div>
              <div>
                <p className="font-bold text-slate-900">{job.companyName}</p>
                <p className="text-xs text-slate-500">Founded 2018 • 100-500 Employees</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium cursor-pointer hover:underline">
              <Globe className="h-4 w-4" /> Visit Website
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
