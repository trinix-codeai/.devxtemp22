'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, GripVertical, MoreHorizontal, DollarSign } from "lucide-react";

export default function DealsPage() {
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/deals')
      .then(res => res.json())
      .then(data => {
        setDeals(data.data || []);
        setLoading(false);
      });
  }, []);

  const stages = [
    { id: 'qualification', name: 'Qualification' },
    { id: 'needs_analysis', name: 'Needs Analysis' },
    { id: 'proposal', name: 'Proposal' },
    { id: 'negotiation', name: 'Negotiation' },
    { id: 'closed_won', name: 'Closed Won' }
  ];

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('dealId', dealId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('dealId');
    
    // Optimistic UI update
    setDeals(prevDeals => prevDeals.map(deal => 
      deal.id === dealId ? { ...deal, stage: stageId } : deal
    ));

    // Optional: Make API call to backend route
    // fetch(`/api/deals/${dealId}/stage`, { method: 'PUT', body: JSON.stringify({ stage: stageId }) });
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto h-full flex flex-col pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-text">Sales Pipeline</h1>
          <p className="text-neutral-text-light text-sm mt-1">Manage deals across different stages.</p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700 text-white rounded-lg shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> New Deal
        </Button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 snap-x">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage.id);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div 
              key={stage.id} 
              className="min-w-[320px] w-[320px] flex flex-col bg-gray-50/50 rounded-xl border border-neutral-border snap-center"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.id)}
            >
              <div className="p-4 border-b border-neutral-border flex justify-between items-center bg-gray-100/30 rounded-t-xl">
                <div>
                  <h3 className="font-semibold text-neutral-text">{stage.name}</h3>
                  <p className="text-xs text-neutral-text-light font-medium mt-0.5">${(stageTotal / 1000).toFixed(1)}k • {stageDeals.length} Deals</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-700 hover:bg-gray-200">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto min-h-[200px]">
                {loading ? (
                  <div className="text-sm text-center text-gray-400 mt-4">Loading...</div>
                ) : stageDeals.map(deal => (
                  <Card 
                    key={deal.id} 
                    className="border border-neutral-border shadow-sm cursor-grab active:cursor-grabbing hover:border-violet-300 transition-colors bg-white relative group"
                    draggable
                    onDragStart={(e) => handleDragStart(e, deal.id)}
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-violet-600 rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-4 flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <div className="font-medium text-sm leading-snug">{deal.name}</div>
                        <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1 -mr-2 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
                          <DollarSign className="w-3 h-3 text-gray-500 mr-0.5" />
                          {deal.value.toLocaleString()}
                        </div>
                        <div className="flex items-center text-xs font-medium text-violet-600 bg-violet-50 px-2 py-1 rounded-md border border-violet-100">
                          {deal.probability}% Win
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
                         <span className="text-[10px] text-gray-400 font-medium">Close: {new Date(deal.expected_close_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                         <GripVertical className="w-4 h-4 text-gray-300" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {!loading && stageDeals.length === 0 && (
                  <div className="border-2 border-dashed border-gray-200 rounded-lg h-24 flex items-center justify-center text-xs text-gray-400">
                    Drop deals here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
