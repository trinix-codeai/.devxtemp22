'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Mail, MousePointerClick, TrendingUp, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function MarketingPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we'd have a specific route for campaigns, using our mock data structure implicitly
    fetch('/api/activities') // Mocking as activities for now since campaign API not built just for speed
      .then(res => res.json())
      .then(() => {
        setCampaigns([
          { id: '1', name: 'Q3 Product Launch Event', type: 'Email', status: 'Active', sent: 15400, opened: 4500, clicked: 800, date: 'Oct 15, 2026' },
          { id: '2', name: 'Re-engagement Newsletter', type: 'Email', status: 'Draft', sent: 0, opened: 0, clicked: 0, date: 'Oct 20, 2026' },
          { id: '3', name: 'Abandoned Cart Series', type: 'Automation', status: 'Active', sent: 3200, opened: 1200, clicked: 400, date: 'Ongoing' },
        ]);
        setLoading(false);
      });
  }, []);

  const performanceData = [
    { name: 'Week 1', opens: 4000, clicks: 2400 },
    { name: 'Week 2', opens: 3000, clicks: 1398 },
    { name: 'Week 3', opens: 2000, clicks: 9800 },
    { name: 'Week 4', opens: 2780, clicks: 3908 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-text">Marketing & Campaigns</h1>
          <p className="text-neutral-text-light text-sm mt-1">Track campaign performance and audiences.</p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-neutral-text-light">Total Sent</p>
                <h3 className="text-3xl font-bold mt-2">124k</h3>
              </div>
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Mail className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-neutral-text-light">Avg. Open Rate</p>
                <h3 className="text-3xl font-bold mt-2">32.4%</h3>
              </div>
              <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-neutral-text-light">Avg. Click Rate</p>
                <h3 className="text-3xl font-bold mt-2">8.7%</h3>
              </div>
              <div className="p-3 bg-violet-50 text-violet-600 rounded-xl">
                <MousePointerClick className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-neutral-text-light">New Leads</p>
                <h3 className="text-3xl font-bold mt-2">1,492</h3>
              </div>
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-0 shadow-sm ring-1 ring-gray-200/50 bg-white">
          <CardHeader>
            <CardTitle>Engagement Overview</CardTitle>
            <CardDescription>Opens vs Clicks over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="opens" fill="#ede9fe" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="clicks" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm ring-1 ring-gray-200/50 bg-white flex flex-col">
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
            <CardDescription>Latest email and social campaigns</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            <div className="space-y-4">
              {campaigns.map(camp => (
                <div key={camp.id} className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm text-neutral-text">{camp.name}</h4>
                    <Badge variant={camp.status === 'Active' ? 'default' : 'secondary'} className={camp.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                      {camp.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center text-xs text-neutral-text-light">
                    <span>{camp.type} • {camp.date}</span>
                    {camp.sent > 0 && <span>{((camp.opened / camp.sent) * 100).toFixed(1)}% Open</span>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
