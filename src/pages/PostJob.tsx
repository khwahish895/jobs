import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { jobService } from '../lib/dataService';
import { Card, Button, Input } from '../components/UI';
import { Briefcase, MapPin, DollarSign, ListChecks, ArrowRight, X } from 'lucide-react';

export default function PostJobPage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    type: 'full-time',
    salary: '',
    description: '',
    tags: [] as string[],
    requirements: [] as string[]
  });

  const [currentTag, setCurrentTag] = useState('');
  const [currentReq, setCurrentReq] = useState('');

  if (profile?.role !== 'recruiter') {
    return (
      <div className="pt-40 text-center px-4">
        <h2 className="text-2xl font-bold text-slate-900">Only recruiters can post jobs</h2>
        <p className="text-slate-500 mt-2">Please switch your role in settings if you are a recruiter.</p>
        <Button onClick={() => navigate('/profile')} className="mt-6">Go to Profile</Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      await jobService.createJob({
        title: formData.title,
        companyId: user.uid,
        companyName: profile.companyName || profile.displayName || 'Unnamed Company',
        location: formData.location,
        type: formData.type as any,
        salary: formData.salary,
        description: formData.description,
        requirements: formData.requirements,
        tags: formData.tags
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (currentTag && !formData.tags.includes(currentTag)) {
      setFormData({ ...formData, tags: [...formData.tags, currentTag] });
      setCurrentTag('');
    }
  };

  const addReq = () => {
    if (currentReq && !formData.requirements.includes(currentReq)) {
      setFormData({ ...formData, requirements: [...formData.requirements, currentReq] });
      setCurrentReq('');
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 max-w-4xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Post a New Job</h1>
        <p className="text-slate-500 mt-2">Connect with the best talent on Nexus Jobs.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Job Title" 
              placeholder="e.g. Senior Frontend Developer" 
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Employment Type</label>
              <select 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="remote">Remote</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Location" 
              placeholder="e.g. San Francisco, CA or Remote" 
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
            <Input 
              label="Salary Range" 
              placeholder="e.g. $100k - $140k" 
              required
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Job Description</label>
            <textarea 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 outline-none min-h-[200px]"
              placeholder="Describe the role, responsibilities, and team..."
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </Card>

        <Card className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-blue-600" /> Key Requirements
            </label>
            <div className="flex gap-2">
              <Input 
                className="flex-1" 
                placeholder="e.g. 5+ years React experience" 
                value={currentReq}
                onChange={(e) => setCurrentReq(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addReq())}
              />
              <Button type="button" variant="secondary" onClick={addReq}>Add</Button>
            </div>
            <ul className="space-y-2">
              {formData.requirements.map((req, i) => (
                <li key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm font-medium text-slate-700">{req}</span>
                  <button type="button" onClick={() => setFormData({ ...formData, requirements: formData.requirements.filter((_, idx) => idx !== i) })}>
                    <X className="h-4 w-4 text-slate-400 hover:text-red-500" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              Technical Tags
            </label>
            <div className="flex gap-2">
              <Input 
                className="flex-1" 
                placeholder="e.g. TypeScript, AWS" 
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" variant="secondary" onClick={addTag}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold flex items-center gap-2">
                  {tag}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setFormData({ ...formData, tags: formData.tags.filter((_, idx) => idx !== i) })} />
                </span>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" loading={loading} className="gap-2 px-10">
            Submit Listing <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
