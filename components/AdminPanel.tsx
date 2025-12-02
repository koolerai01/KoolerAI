import React, { useState } from 'react';
import { AffiliateProgram, UserProfile } from '../types';
import { 
  TrendingUp, 
  Users, 
  MousePointer2, 
  Search, 
  Trash2, 
  Star, 
  MoreHorizontal,
  ArrowUpRight,
  Shield,
  ShieldAlert,
  UserCheck,
  UserX,
  Mail,
  Calendar,
  Layout
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminPanelProps {
  programs: AffiliateProgram[];
  users: UserProfile[];
  onToggleFeatured: (id: string) => void;
  onDeleteProgram: (id: string) => void;
  onUpdateUser: (user: UserProfile) => void;
  onDeleteUser: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  programs, 
  users, 
  onToggleFeatured, 
  onDeleteProgram,
  onUpdateUser,
  onDeleteUser
}) => {
  const [activeTab, setActiveTab] = useState<'programs' | 'users'>('programs');
  const [searchTerm, setSearchTerm] = useState('');

  const totalClicks = programs.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
  const featuredCount = programs.filter(p => p.isFeatured).length;
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;

  // Filter content based on active tab and search
  const filteredPrograms = programs.filter(p => 
    p.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock data for the activity chart
  const data = [
    { name: 'Mon', clicks: 400 },
    { name: 'Tue', clicks: 300 },
    { name: 'Wed', clicks: 550 },
    { name: 'Thu', clicks: 450 },
    { name: 'Fri', clicks: 600 },
    { name: 'Sat', clicks: 380 },
    { name: 'Sun', clicks: 430 },
  ];

  const handleRoleToggle = (user: UserProfile) => {
    onUpdateUser({
      ...user,
      role: user.role === 'admin' ? 'user' : 'admin'
    });
  };

  const handleStatusToggle = (user: UserProfile) => {
    onUpdateUser({
      ...user,
      status: user.status === 'active' ? 'suspended' : 'active'
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Admin Dashboard</h1>
            <p className="text-zinc-500">Manage your affiliate portfolio and users.</p>
          </div>
          <div className="flex gap-3">
             <div className="flex bg-white rounded-lg p-1 border border-zinc-200">
               <button 
                 onClick={() => setActiveTab('programs')}
                 className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                   activeTab === 'programs' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'
                 }`}
               >
                 Programs
               </button>
               <button 
                 onClick={() => setActiveTab('users')}
                 className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                   activeTab === 'users' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'
                 }`}
               >
                 Users
               </button>
             </div>
             <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium shadow-sm shadow-emerald-200 transition-colors">
               + Add New
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <Layout className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-zinc-900">{programs.length}</div>
            <div className="text-sm text-zinc-500">Active Programs</div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <Star className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-zinc-900">{featuredCount}</div>
            <div className="text-sm text-zinc-500">Featured</div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-zinc-900">{totalUsers}</div>
            <div className="text-sm text-zinc-500">{activeUsers} Active Users</div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                <MousePointer2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +5.2%
              </span>
            </div>
            <div className="text-3xl font-bold text-zinc-900">{totalClicks.toLocaleString()}</div>
            <div className="text-sm text-zinc-500">Total Clicks</div>
          </div>
        </div>

        {/* Chart Section (Only visible on Programs tab for now) */}
        {activeTab === 'programs' && (
          <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-6">Traffic Overview</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#94a3b8'}} />
                  <Tooltip 
                    cursor={{fill: '#f4f4f5'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="clicks" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Management Table */}
        <div className="bg-white rounded-xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900">
              {activeTab === 'programs' ? 'Program Management' : 'User Management'}
            </h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder={`Search ${activeTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 border border-zinc-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-zinc-500 font-medium">
                <tr>
                  {activeTab === 'programs' ? (
                    <>
                      <th className="px-6 py-4">Program Name</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Commission</th>
                      <th className="px-6 py-4">Clicks</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Joined</th>
                    </>
                  )}
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {activeTab === 'programs' ? (
                  filteredPrograms.map((program) => (
                    <tr key={program.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={program.logo} 
                            className="w-8 h-8 rounded object-contain bg-white border border-zinc-200"
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/fallback/200'; }}
                          />
                          <span className="font-semibold text-zinc-900">{program.companyName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => onToggleFeatured(program.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                            program.isFeatured 
                              ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' 
                              : 'bg-zinc-100 text-zinc-600 border-zinc-200 hover:bg-zinc-200'
                          }`}
                        >
                          <Star className={`w-3 h-3 ${program.isFeatured ? 'fill-current' : ''}`} />
                          {program.isFeatured ? 'Featured' : 'Standard'}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-zinc-600">{program.commissionAmount}</td>
                      <td className="px-6 py-4 text-zinc-600">{program.clicks.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => onDeleteProgram(program.id)}
                            className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={user.avatar} 
                            className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold text-zinc-900">{user.name}</span>
                            <span className="text-xs text-zinc-400">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleRoleToggle(user)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                            user.role === 'admin' 
                              ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100' 
                              : 'bg-zinc-100 text-zinc-600 border-zinc-200 hover:bg-zinc-200'
                          }`}
                        >
                          {user.role === 'admin' ? <ShieldAlert className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                          {user.role.toUpperCase()}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleStatusToggle(user)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                            user.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                          }`}
                        >
                          {user.status === 'active' ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                          {user.status === 'active' ? 'Active' : 'Suspended'}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-zinc-600 text-xs">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-zinc-400" />
                          {new Date(user.joinedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Email User"
                            onClick={() => window.open(`mailto:${user.email}`)}
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => onDeleteUser(user.id)}
                            className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {(activeTab === 'programs' ? filteredPrograms : filteredUsers).length === 0 && (
                <div className="p-8 text-center text-zinc-400 text-sm">
                   No {activeTab} found matching your search.
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPanel;