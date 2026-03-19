'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Settings, Activity, CreditCard, ShieldCheck, Mail, Save } from "lucide-react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'roles', label: 'Roles & Permissions', icon: ShieldCheck },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
    { id: 'audit', label: 'Audit Logs', icon: Activity },
    { id: 'settings', label: 'General Settings', icon: Settings },
  ];

  const mockUsersList = [
    { id: 1, name: 'Sarah Connor', email: 'admin@acme.com', role: 'System Admin', status: 'Active', lastLogin: '2 mins ago' },
    { id: 2, name: 'John Doe', email: 'sales@acme.com', role: 'Sales Rep', status: 'Active', lastLogin: '1 hour ago' },
    { id: 3, name: 'Emily Stone', email: 'manager@acme.com', role: 'Sales Manager', status: 'Active', lastLogin: '3 hours ago' },
    { id: 4, name: 'Michael Scott', email: 'support@acme.com', role: 'Support Agent', status: 'Inactive', lastLogin: '2 days ago' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full pb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-text">Administration</h1>
        <p className="text-neutral-text-light text-sm mt-1">Manage users, roles, billing, and system settings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-violet-50 text-violet-700' 
                    : 'text-neutral-text hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-violet-600' : 'text-gray-400'}`} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1">
          {activeTab === 'users' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold text-neutral-text">Team Members</h2>
                  <p className="text-sm text-neutral-text-light">Manage who has access to your workspace.</p>
                </div>
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">Invite User</Button>
              </div>

              <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-100">
                    <div className="grid grid-cols-12 gap-4 p-4 text-xs font-semibold text-neutral-text-light bg-gray-50 rounded-t-xl uppercase tracking-wider">
                      <div className="col-span-4">User</div>
                      <div className="col-span-3">Role</div>
                      <div className="col-span-2">Status</div>
                      <div className="col-span-3">Last Login</div>
                    </div>
                    {mockUsersList.map(user => (
                      <div key={user.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors">
                        <div className="col-span-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-semibold text-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-text">{user.name}</p>
                            <p className="text-xs text-neutral-text-light">{user.email}</p>
                          </div>
                        </div>
                        <div className="col-span-3">
                          <span className="text-sm text-neutral-text">{user.role}</span>
                        </div>
                        <div className="col-span-2">
                          <Badge variant="outline" className={user.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-700 border-gray-200'}>
                            {user.status}
                          </Badge>
                        </div>
                        <div className="col-span-3 text-sm text-neutral-text-light flex justify-between items-center">
                          {user.lastLogin}
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-violet-600 hover:text-violet-700 hover:bg-violet-50">Edit</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h2 className="text-xl font-semibold text-neutral-text">General Settings</h2>
                <p className="text-sm text-neutral-text-light">Configure your company workspace details.</p>
              </div>

              <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
                <CardHeader>
                  <CardTitle>Company Profile</CardTitle>
                  <CardDescription>This information will be displayed on your invoices and public pages.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Company Name</label>
                      <Input defaultValue="Acme Corp" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Support Email</label>
                      <Input defaultValue="support@acme.com" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium">Headquarters Address</label>
                      <Input defaultValue="123 Tech Boulevard, Suite 400, San Francisco, CA 94105" />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                      <Save className="w-4 h-4 mr-2" /> Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-sm ring-1 ring-red-200 bg-red-50/50">
                <CardHeader>
                  <CardTitle className="text-red-700">Danger Zone</CardTitle>
                  <CardDescription className="text-red-600/80">Irreversible actions for your workspace.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" className="bg-red-600 hover:bg-red-700 border-0">Delete Workspace</Button>
                </CardContent>
              </Card>
            </div>
          )}
          
          {/* Other tabs empty state */}
          {['roles', 'billing', 'audit'].includes(activeTab) && (
            <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 animate-in fade-in duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                <Settings className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-medium text-neutral-text">Module under construction</h3>
              <p className="text-sm text-neutral-text-light mt-1">Check back later for updates.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
