import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { Card, Button, Input } from '../components/UI';
import { User, Shield, Briefcase, Building2, Save, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ProfilePage() {
  const { profile, user, updateProfile, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    displayName: profile?.displayName || '',
    bio: profile?.bio || '',
    role: profile?.role || 'seeker',
    companyName: profile?.companyName || '',
    skills: profile?.skills?.join(', ') || ''
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile({
        displayName: formData.displayName,
        bio: formData.bio,
        role: formData.role as any,
        companyName: formData.role === 'recruiter' ? formData.companyName : undefined,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
      });
      alert('Profile updated successfully!');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 max-w-4xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Your Profile</h1>
        <p className="text-slate-500 mt-2">Manage your professional identity and role on the platform.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <aside className="space-y-6">
          <Card className="text-center p-8">
            <div className="h-24 w-24 rounded-full bg-slate-100 border-4 border-white shadow-xl mx-auto flex items-center justify-center overflow-hidden mb-4">
              {user?.photoURL ? <img src={user.photoURL} alt="User" /> : <User className="h-10 w-10 text-slate-400" />}
            </div>
            <h2 className="font-bold text-slate-900 text-lg">{profile?.displayName}</h2>
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-1">{profile?.role}</p>
            <div className="pt-6 border-t border-slate-50 mt-6">
              <Button variant="danger" size="sm" className="w-full gap-2" onClick={signOut}>
                <LogOut className="h-4 w-4" /> Sign Out
              </Button>
            </div>
          </Card>

          <Card className="p-4 bg-blue-600 text-white border-0 shadow-blue-200">
            <div className="flex items-start gap-3">
              <Shield className="h-6 w-6 opacity-70" />
              <div>
                <p className="font-bold">Trust & Integrity</p>
                <p className="text-xs text-blue-100 mt-1">Verified profiles get 3x more responses from recruiters and better job matches.</p>
              </div>
            </div>
          </Card>
        </aside>

        <main className="md:col-span-2 space-y-6">
          <Card className="space-y-8">
            <section className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">Account Role</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormData({ ...formData, role: 'seeker' })}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    formData.role === 'seeker' ? "border-blue-600 bg-blue-50/50" : "border-slate-100 hover:border-slate-200"
                  )}
                >
                  <Briefcase className={cn("h-6 w-6", formData.role === 'seeker' ? "text-blue-600" : "text-slate-400")} />
                  <span className={cn("text-sm font-bold", formData.role === 'seeker' ? "text-blue-600" : "text-slate-500")}>Seeker</span>
                </button>
                <button 
                  onClick={() => setFormData({ ...formData, role: 'recruiter' })}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    formData.role === 'recruiter' ? "border-blue-600 bg-blue-50/50" : "border-slate-100 hover:border-slate-200"
                  )}
                >
                  <Building2 className={cn("h-6 w-6", formData.role === 'recruiter' ? "text-blue-600" : "text-slate-400")} />
                  <span className={cn("text-sm font-bold", formData.role === 'recruiter' ? "text-blue-600" : "text-slate-500")}>Recruiter</span>
                </button>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">Basic Info</h3>
              <div className="space-y-4">
                <Input 
                  label="Display Name" 
                  value={formData.displayName} 
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })} 
                />
                {formData.role === 'recruiter' && (
                  <Input 
                    label="Company Name" 
                    value={formData.companyName} 
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} 
                  />
                )}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Bio</label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 focus:ring-2 focus:ring-blue-500/20 outline-none min-h-[100px]"
                    placeholder="Tell us about yourself..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>
                <Input 
                  label="Skills (comma separated)" 
                  placeholder="React, TypeScript, Figma" 
                  value={formData.skills} 
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })} 
                />
              </div>
            </section>

            <div className="flex justify-end pt-6 border-t border-slate-50">
              <Button loading={loading} onClick={handleSave} className="gap-2">
                <Save className="h-5 w-5" /> Save Changes
              </Button>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
