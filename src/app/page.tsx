'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Hexagon, ArrowRight, CheckCircle2, Zap, BarChart3, Shield } from 'lucide-react';

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-neutral-background text-neutral-text overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <Hexagon className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">NexusCRM</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link href="#features" className="hover:text-violet-600 transition-colors">Features</Link>
            <Link href="#solutions" className="hover:text-violet-600 transition-colors">Solutions</Link>
            <Link href="#pricing" className="hover:text-violet-600 transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Log in</Link>
            <Button className="bg-neutral-text text-white hover:bg-gray-800 rounded-full text-sm font-medium">
              Start Free Trial
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="relative px-6 max-w-7xl mx-auto text-center">
          {/* Decorative glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />
          
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center max-w-4xl mx-auto"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              NexusAI 2.0 is now live
            </motion.div>
            
            <motion.h1 variants={item} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
               The Intelligent <br className="hidden md:block"/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">
                 Customer Relationship
               </span> Platform
            </motion.h1>
            
            <motion.p variants={item} className="text-lg md:text-xl text-neutral-text-light max-w-2xl mb-10 leading-relaxed">
              Go beyond traditional contact management. NexusCRM leverages predictive AI, automated workflows, and deep insights to help your team close more deals, faster.
            </motion.p>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
               <Button className="w-full sm:w-auto h-12 px-8 text-base bg-violet-600 hover:bg-violet-700 text-white rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-violet-200">
                 Get Started Free <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
               <Button className="w-full sm:w-auto h-12 px-8 text-base bg-white text-neutral-text border border-gray-200 hover:bg-gray-50 rounded-full transition-all">
                 Book a Demo
               </Button>
            </motion.div>
          </motion.div>

          {/* Hero Image / Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
            className="mt-20 mx-auto max-w-5xl rounded-2xl border border-gray-200/50 shadow-2xl overflow-hidden bg-white ring-1 ring-gray-900/5"
          >
            <div className="h-10 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden flex items-center justify-center dashboard-mockup">
               {/* Simplified Mockup Representation */}
               <div className="absolute inset-0 bg-gradient-to-br from-violet-50 to-blue-50/50 opacity-50" />
               <div className="flex w-full h-full p-6 gap-6 absolute inset-0">
                 {/* Mock Sidebar */}
                 <div className="w-48 bg-white/80 rounded-xl shadow-sm border border-gray-200/50 p-4 hidden md:flex flex-col gap-3">
                   <div className="h-8 bg-gray-200/50 rounded-md w-3/4 mb-4" />
                   <div className="h-4 bg-gray-200/50 rounded-md w-full" />
                   <div className="h-4 bg-gray-200/50 rounded-md w-4/5" />
                   <div className="h-4 bg-gray-200/50 rounded-md w-full" />
                   <div className="h-4 bg-violet-200 rounded-md w-5/6 mt-2" /> {/* Active state */}
                 </div>
                 {/* Mock Main Content */}
                 <div className="flex-1 flex flex-col gap-6">
                   <div className="h-12 bg-white/80 rounded-xl shadow-sm border border-gray-200/50" />
                   <div className="flex gap-4">
                     <div className="flex-1 h-24 bg-white/80 rounded-xl shadow-sm border border-gray-200/50" />
                     <div className="flex-1 h-24 bg-white/80 rounded-xl shadow-sm border border-gray-200/50" />
                     <div className="flex-1 h-24 bg-white/80 rounded-xl shadow-sm border border-gray-200/50" />
                   </div>
                   <div className="flex-1 bg-white/80 rounded-xl shadow-sm border border-gray-200/50" />
                 </div>
               </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to grow</h2>
            <p className="text-lg text-neutral-text-light max-w-2xl mx-auto">
              Purpose-built tools for every stage of your customer lifecycle, united in one beautiful platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6" />
               </div>
               <h3 className="text-xl font-bold mb-3">Predictive Selling</h3>
               <p className="text-neutral-text-light leading-relaxed mb-6">
                 Our AI analyzes historical data to score leads and predict revenue, so you focus on what actually closes.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-violet-600" /> AI Lead Scoring
                 </li>
                 <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-violet-600" /> Sentiment Analysis
                 </li>
               </ul>
             </div>

             <div className="p-8 rounded-3xl bg-violet-600 text-white shadow-xl shadow-violet-200 transform md:-translate-y-4">
               <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <Zap className="w-6 h-6" />
               </div>
               <h3 className="text-xl font-bold mb-3 text-white">Automated Workflows</h3>
               <p className="text-violet-100 leading-relaxed mb-6">
                 Build powerful automations visually. Trigger emails, assign tasks, and update records without writing code.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center gap-2 text-sm font-medium text-violet-50">
                    <CheckCircle2 className="w-4 h-4 text-violet-300" /> Visual Builder
                 </li>
                 <li className="flex items-center gap-2 text-sm font-medium text-violet-50">
                    <CheckCircle2 className="w-4 h-4 text-violet-300" /> 100+ Integrations
                 </li>
               </ul>
             </div>

             <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
               <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6" />
               </div>
               <h3 className="text-xl font-bold mb-3">Enterprise Security</h3>
               <p className="text-neutral-text-light leading-relaxed mb-6">
                 Bank-grade security, granular permissions, and comprehensive audit logs keep your data safe and compliant.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-violet-600" /> Role-Based Access
                 </li>
                 <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-violet-600" /> SOC2 Compliant
                 </li>
               </ul>
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 py-12 text-center text-gray-400">
         <div className="max-w-7xl mx-auto flex flex-col items-center">
            <div className="flex items-center gap-2 mb-6 opacity-50">
              <Hexagon className="w-6 h-6" />
              <span className="font-bold text-xl tracking-tight">NexusCRM</span>
            </div>
            <p>© {new Date().getFullYear()} NexusCRM Inc. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}
