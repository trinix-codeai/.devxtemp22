import { addDays, subDays } from 'date-fns';

const now = new Date();

export const mockCompanies = [
  { id: 'comp-1', name: 'Acme Corp', slug: 'acme', logo: 'https://ui-avatars.com/api/?name=Acme+Corp&background=0D8ABC&color=fff', industry: 'Technology', size: '51-200', subscription_tier: 'enterprise', created_at: subDays(now, 365).toISOString() },
  { id: 'comp-2', name: 'GlobalTech', slug: 'globaltech', logo: 'https://ui-avatars.com/api/?name=GlobalTech&background=F59E0B&color=fff', industry: 'Software', size: '201-500', subscription_tier: 'growth', created_at: subDays(now, 200).toISOString() },
];

export const mockUsers = [
  { id: 'user-1', company_id: 'comp-1', email: 'admin@acme.com', first_name: 'Sarah', last_name: 'Connor', profile_image: 'https://i.pravatar.cc/150?u=user-1', role: 'admin', department: 'Operations', phone: '555-0100', last_login: now.toISOString(), created_at: subDays(now, 365).toISOString() },
  { id: 'user-2', company_id: 'comp-1', email: 'sales@acme.com', first_name: 'John', last_name: 'Doe', profile_image: 'https://i.pravatar.cc/150?u=user-2', role: 'sales_rep', department: 'Sales', phone: '555-0101', last_login: now.toISOString(), created_at: subDays(now, 300).toISOString() },
  { id: 'user-3', company_id: 'comp-1', email: 'manager@acme.com', first_name: 'Emily', last_name: 'Stone', profile_image: 'https://i.pravatar.cc/150?u=user-3', role: 'sales_manager', department: 'Sales', phone: '555-0102', last_login: now.toISOString(), created_at: subDays(now, 320).toISOString() },
  { id: 'user-4', company_id: 'comp-1', email: 'support@acme.com', first_name: 'Michael', last_name: 'Scott', profile_image: 'https://i.pravatar.cc/150?u=user-4', role: 'support_agent', department: 'Support', phone: '555-0103', last_login: now.toISOString(), created_at: subDays(now, 250).toISOString() },
];

export const mockContacts = [
  { id: 'contact-1', company_id: 'comp-1', owner_id: 'user-2', first_name: 'Alice', last_name: 'Smith', email: 'alice@example.com', phone: '555-0201', mobile: '555-0202', job_title: 'CTO', account_name: 'Tech Innovators', industry: 'Technology', lead_source: 'website', lead_score: 85, status: 'prospect', address: { city: 'San Francisco', state: 'CA', country: 'USA' }, tags: ['VIP', 'tech'], created_at: subDays(now, 45).toISOString(), updated_at: subDays(now, 2).toISOString() },
  { id: 'contact-2', company_id: 'comp-1', owner_id: 'user-2', first_name: 'Bob', last_name: 'Johnson', email: 'bob@example.com', phone: '555-0203', job_title: 'VP of Engineering', account_name: 'Innovate LLC', industry: 'Software', lead_source: 'referral', lead_score: 92, status: 'lead', address: { city: 'Austin', state: 'TX', country: 'USA' }, tags: ['referral'], created_at: subDays(now, 10).toISOString(), updated_at: subDays(now, 1).toISOString() },
  { id: 'contact-3', company_id: 'comp-1', owner_id: 'user-3', first_name: 'Charlie', last_name: 'Davis', email: 'charlie@example.com', phone: '555-0205', job_title: 'CEO', account_name: 'Future Corp', industry: 'Finance', lead_source: 'campaign', lead_score: 45, status: 'lead', address: { city: 'New York', state: 'NY', country: 'USA' }, tags: ['cold'], created_at: subDays(now, 60).toISOString(), updated_at: subDays(now, 30).toISOString() },
  { id: 'contact-4', company_id: 'comp-1', owner_id: null, first_name: 'Diana', last_name: 'Prince', email: 'diana@example.com', phone: '555-0206', job_title: 'Director', account_name: 'Global Export', industry: 'Logistics', lead_source: 'social', lead_score: 78, status: 'customer', address: { city: 'London', country: 'UK' }, tags: ['international'], created_at: subDays(now, 120).toISOString(), updated_at: subDays(now, 5).toISOString() },
];

export const mockDeals = [
  { id: 'deal-1', company_id: 'comp-1', contact_id: 'contact-1', owner_id: 'user-2', name: 'Tech Innovators - Enterprise License', value: 50000, currency: 'USD', stage: 'negotiation', probability: 80, expected_close_date: addDays(now, 15).toISOString(), created_at: subDays(now, 20).toISOString(), updated_at: subDays(now, 2).toISOString() },
  { id: 'deal-2', company_id: 'comp-1', contact_id: 'contact-2', owner_id: 'user-2', name: 'Innovate LLC - Annual Subscription', value: 12000, currency: 'USD', stage: 'qualification', probability: 20, expected_close_date: addDays(now, 45).toISOString(), created_at: subDays(now, 5).toISOString(), updated_at: subDays(now, 5).toISOString() },
  { id: 'deal-3', company_id: 'comp-1', contact_id: 'contact-4', owner_id: 'user-3', name: 'Global Export - Custom Integration', value: 25000, currency: 'USD', stage: 'closed_won', probability: 100, expected_close_date: subDays(now, 10).toISOString(), actual_close_date: subDays(now, 10).toISOString(), created_at: subDays(now, 60).toISOString(), updated_at: subDays(now, 10).toISOString() },
  { id: 'deal-4', company_id: 'comp-1', contact_id: 'contact-3', owner_id: 'user-2', name: 'Future Corp - Starter Plan', value: 2000, currency: 'USD', stage: 'proposal', probability: 50, expected_close_date: addDays(now, 30).toISOString(), created_at: subDays(now, 15).toISOString(), updated_at: subDays(now, 10).toISOString() },
];

export const mockActivities = [
  { id: 'act-1', company_id: 'comp-1', user_id: 'user-2', contact_id: 'contact-1', deal_id: 'deal-1', type: 'call', subject: 'Discovery Call', description: 'Discussed requirements for the enterprise license.', scheduled_at: subDays(now, 18).toISOString(), completed_at: subDays(now, 18).toISOString(), duration: 45, outcome: 'Positive response, moving to proposal.', created_at: subDays(now, 18).toISOString() },
  { id: 'act-2', company_id: 'comp-1', user_id: 'user-2', contact_id: 'contact-1', deal_id: 'deal-1', type: 'email', subject: 'Follow up on proposal', description: 'Sent the pricing breakdown as requested.', scheduled_at: subDays(now, 5).toISOString(), completed_at: subDays(now, 5).toISOString(), duration: 10, outcome: 'Sent via email tracking.', created_at: subDays(now, 5).toISOString() },
  { id: 'act-3', company_id: 'comp-1', user_id: 'user-2', contact_id: 'contact-2', deal_id: 'deal-2', type: 'meeting', subject: 'Initial Demo', description: 'Showcasing the CRM features for their sales team.', scheduled_at: addDays(now, 2).toISOString(), completed_at: null, duration: 60, outcome: null, created_at: subDays(now, 2).toISOString() },
];

export const mockTickets = [
  { id: 'ticket-1', company_id: 'comp-1', contact_id: 'contact-4', assigned_to_id: 'user-4', subject: 'Login Issue', description: 'User cannot login to the portal. Getting 403 error.', priority: 'high', status: 'in_progress', channel: 'portal', created_at: subDays(now, 1).toISOString(), updated_at: subDays(now, 0.5).toISOString() },
  { id: 'ticket-2', company_id: 'comp-1', contact_id: 'contact-1', assigned_to_id: null, subject: 'Billing Question', description: 'Need clarification on the recent invoice.', priority: 'medium', status: 'open', channel: 'email', created_at: subDays(now, 2).toISOString(), updated_at: subDays(now, 2).toISOString() },
];

export const mockInsights = [
  { id: 'insight-1', company_id: 'comp-1', entity_type: 'contact', entity_id: 'contact-1', insight_type: 'lead_score', score: 85, explanation: 'High engagement across email campaigns and website visits.', recommendation: { action: 'schedule_demo', priority: 'high' }, created_at: now.toISOString() },
  { id: 'insight-2', company_id: 'comp-1', entity_type: 'contact', entity_id: 'contact-3', insight_type: 'churn_risk', score: 75, explanation: 'No activity in the last 30 days. Did not respond to last 2 emails.', recommendation: { action: 'send_reengagement_campaign', priority: 'medium' }, created_at: now.toISOString() },
  { id: 'insight-3', company_id: 'comp-1', entity_type: 'deal', entity_id: 'deal-1', insight_type: 'sentiment', score: 90, explanation: 'Recent call transcript shows strong positive sentiment and intent to buy.', recommendation: { action: 'offer_upsell_package', priority: 'low' }, created_at: now.toISOString() },
];

export const mockCampaigns = [
  { id: 'camp-1', company_id: 'comp-1', name: 'Q3 Software Promo', type: 'email', status: 'active', start_date: subDays(now, 10).toISOString(), end_date: addDays(now, 20).toISOString(), budget: 5000, metrics: { sent: 15000, opened: 4500, clicked: 800, converted: 45 }, created_at: subDays(now, 15).toISOString() }
];

export const mockKnowledgeBase = [
  { id: 'kb-1', company_id: 'comp-1', title: 'How to Reset Your Password', slug: 'reset-password', content: 'Here are the steps to reset your password...', category: 'Account Management', views: 345, helpful_count: 56, created_at: subDays(now, 100).toISOString(), updated_at: subDays(now, 50).toISOString() }
];
 