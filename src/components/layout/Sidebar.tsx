'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Activity, 
  Mail, 
  LifeBuoy, 
  Settings, 
  BarChart, 
  Hexagon 
} from 'lucide-react';
import { useSession } from 'next-auth/react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Deals', href: '/deals', icon: Briefcase },
  { name: 'Activities', href: '/activities', icon: Activity },
  { name: 'Campaigns', href: '/marketing', icon: Mail },
  { name: 'Support', href: '/support', icon: LifeBuoy },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <div className="w-64 bg-white border-r border-neutral-border flex flex-col shadow-sm z-10 transition-all duration-300">
      <div className="h-16 flex items-center gap-3 px-6 border-b border-neutral-border">
        <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
          <Hexagon className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-neutral-text">NexusCRM</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative overflow-hidden",
                isActive 
                  ? "text-violet-700 bg-violet-50 font-semibold" 
                  : "text-neutral-text-light hover:text-neutral-text hover:bg-gray-50"
              )}
            >
              {isActive && (
                 <span className="absolute left-0 top-0 bottom-0 w-1 bg-violet-600 rounded-r-md" />
              )}
              <Icon className={cn("w-5 h-5", isActive ? "text-violet-600" : "text-gray-400 group-hover:text-gray-600")} />
              {item.name}
            </Link>
          );
        })}

        {/* Admin Section */}
        {session?.user?.role === 'admin' && (
          <div className="pt-4 mt-4 border-t border-neutral-border">
            <div className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Administration</div>
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                pathname.startsWith('/admin') ? "text-violet-700 bg-violet-50" : "text-neutral-text-light hover:bg-gray-50"
              )}
            >
              <Settings className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
              Settings
            </Link>
          </div>
        )}
      </nav>
      
      {/* Bottom User Profile Teaser */}
      <div className="p-4 border-t border-neutral-border bg-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold border border-violet-200">
            {session?.user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-text truncate">{session?.user?.name}</p>
            <p className="text-xs text-neutral-text-light truncate capitalize">{session?.user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
