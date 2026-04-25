import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Filter, Briefcase, Bookmark, ChevronRight } from 'lucide-react';
import { jobService } from '../lib/dataService';
import { Job } from '../types';
import { Card, Button, Input, Badge } from '../components/UI';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    const filters = {
      title: search,
      location: location,
      type: type === 'all' ? undefined : type
    };
    const data = await jobService.getJobs(filters as any);
    setJobs(data);
    setLoading(false);
  };

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Filter className="h-4 w-4" /> Filters
            </h3>
            <div className="space-y-6">
              <Input 
                label="Search Keywords" 
                placeholder="e.g. Designer, React" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Input 
                label="Location" 
                placeholder="City or Remote" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Job Type</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <Button onClick={fetchJobs} className="w-full">Apply Filters</Button>
            </div>
          </div>
        </aside>

        {/* Job Listings */}
        <main className="flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">{jobs.length} Jobs Found</h2>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 w-full bg-slate-200 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                >
                  <Link to={`/jobs/${job.id}`}>
                    <Card className="hover:border-blue-200 transition-colors cursor-pointer group">
                      <div className="flex flex-col sm:flex-row items-start gap-4">
                        <div className="h-14 w-14 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:bg-blue-50 transition-colors">
                          {job.companyLogo ? (
                            <img src={job.companyLogo} alt={job.companyName} className="h-8 w-8 object-contain" />
                          ) : (
                            <Briefcase className="h-7 w-7 text-blue-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {job.title}
                              </h3>
                              <p className="text-slate-500 font-medium">{job.companyName}</p>
                            </div>
                            <button className="text-slate-300 hover:text-blue-500 transition-colors">
                              <Bookmark className="h-5 w-5" />
                            </button>
                          </div>
                          
                          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 font-medium">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" /> {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" /> {job.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <Search className="h-4 w-4" /> {job.salary}
                            </span>
                            <span className="ml-auto text-xs text-slate-400">
                              {job.postedAt ? `Posted ${formatDistanceToNow(job.postedAt)} ago` : 'Just posted'}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {job.tags?.slice(0, 3).map(tag => (
                              <Badge key={tag}>{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}

              {jobs.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200 text-slate-500">
                  <Search className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-medium">No jobs matching your criteria</p>
                  <Button variant="ghost" onClick={() => { setSearch(''); setLocation(''); setType('all'); fetchJobs(); }} className="mt-2">
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
