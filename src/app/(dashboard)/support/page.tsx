'use client';

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function SupportPage() {
  const [tickets] = useState([
    { id: 'T-1042', subject: 'Unable to sync Google Calendar', customer: 'Alice Smith', status: 'open', priority: 'high', time: '2h ago' },
    { id: 'T-1043', subject: 'Billing discrepancy on invoice', customer: 'Bob Johnson', status: 'in_progress', priority: 'medium', time: '4h ago' },
    { id: 'T-1044', subject: 'How to create custom workflow?', customer: 'Charlie Davis', status: 'resolved', priority: 'low', time: '1d ago' },
    { id: 'T-1045', subject: 'API Rate limit exceeded', customer: 'Diana Prince', status: 'open', priority: 'urgent', time: '10m ago' },
  ]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-text">Support Tickets</h1>
          <p className="text-neutral-text-light text-sm mt-1">Manage customer inquiries and issues.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white">Knowledge Base</Button>
          <Button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg shadow-sm">
            Create Ticket
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white border-0 shadow-sm ring-1 ring-gray-200/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-full">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-text">12</p>
              <p className="text-xs font-medium text-neutral-text-light uppercase tracking-wider">Unresolved</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-0 shadow-sm ring-1 ring-gray-200/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-text">1.4h</p>
              <p className="text-xs font-medium text-neutral-text-light uppercase tracking-wider">Avg Response</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-0 shadow-sm ring-1 ring-gray-200/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-full">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-text">98%</p>
              <p className="text-xs font-medium text-neutral-text-light uppercase tracking-wider">CSAT Score</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-0 shadow-sm ring-1 ring-gray-200/50">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search tickets..." className="pl-9 h-9" />
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="cursor-pointer bg-violet-100 text-violet-700 hover:bg-violet-200">Open (12)</Badge>
            <Badge variant="secondary" className="cursor-pointer bg-gray-100 text-gray-600 hover:bg-gray-200">All Tickets</Badge>
          </div>
        </div>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {tickets.map(ticket => (
              <div key={ticket.id} className="p-4 hover:bg-gray-50 flex items-center justify-between cursor-pointer transition-colors">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className={`w-2 h-2 rounded-full ${
                      ticket.priority === 'urgent' ? 'bg-red-500' :
                      ticket.priority === 'high' ? 'bg-orange-500' :
                      ticket.priority === 'medium' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-text text-sm flex items-center gap-2">
                      {ticket.subject}
                      <span className="text-xs text-neutral-text-light font-normal">#{ticket.id}</span>
                    </h4>
                    <p className="text-xs text-neutral-text-light mt-1">
                      From <span className="font-medium text-gray-700">{ticket.customer}</span> • {ticket.time}
                    </p>
                  </div>
                </div>
                <div>
                   <Badge variant="outline" className={
                     ticket.status === 'open' ? 'text-blue-600 bg-blue-50 border-blue-200' :
                     ticket.status === 'in_progress' ? 'text-yellow-700 bg-yellow-50 border-yellow-200' :
                     'text-green-700 bg-green-50 border-green-200'
                   }>
                     {ticket.status.replace('_', ' ')}
                   </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
