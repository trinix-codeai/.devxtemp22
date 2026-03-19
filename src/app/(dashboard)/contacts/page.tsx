'use client';

import { useState, useEffect } from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Plus, Filter, MoreHorizontal } from 'lucide-react';

export default function ContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from mock API built earlier
    fetch('/api/contacts')
      .then(res => res.json())
      .then(data => {
        setContacts(data.data || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-text">Contacts</h1>
          <p className="text-neutral-text-light text-sm mt-1">Manage your leads, prospects, and customers.</p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> Add Contact
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-neutral-border shadow-sm flex flex-col flex-1 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-neutral-border flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search contacts..." className="pl-9 bg-white border-gray-200" />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="outline" className="bg-white hover:bg-gray-50">
              <Filter className="w-4 h-4 mr-2 text-gray-500" /> Filters
            </Button>
            <Button variant="outline" className="bg-white hover:bg-gray-50">Export</Button>
          </div>
        </div>

        {/* Table Container */}
        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-gray-50 sticky top-0 z-10">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[300px]">Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Job Title & Company</TableHead>
                <TableHead>Lead Score</TableHead>
                <TableHead>Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                    Loading contacts...
                  </TableCell>
                </TableRow>
              ) : contacts.map((contact) => (
                <TableRow key={contact.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-gray-100">
                        <AvatarFallback className="bg-violet-100 text-violet-700">
                          {contact.first_name[0]}{contact.last_name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-neutral-text">{contact.first_name} {contact.last_name}</div>
                        <div className="text-xs text-neutral-text-light">{contact.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      contact.status === 'customer' ? 'bg-green-50 text-green-700 border-green-200' :
                      contact.status === 'lead' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      contact.status === 'prospect' ? 'bg-violet-50 text-violet-700 border-violet-200' :
                      'bg-gray-50 text-gray-700 border-gray-200'
                    }>
                      {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-neutral-text">{contact.job_title}</div>
                    <div className="text-xs text-neutral-text-light">{contact.account_name}</div>
                  </TableCell>
                  <TableCell>
                    {contact.lead_score > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[80px] h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${contact.lead_score > 80 ? 'bg-green-500' : contact.lead_score > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${contact.lead_score}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{contact.lead_score}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">N/A</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-neutral-text-light">
                    {new Date(contact.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600 rounded-full">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-4 border-t border-neutral-border text-sm text-neutral-text-light flex justify-between items-center bg-white">
          <span>Showing 1 to {contacts.length} of {contacts.length} entries</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
