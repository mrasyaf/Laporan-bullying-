import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  ChevronRight,
  ClipboardList,
  UserCircle,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  roles: string[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/app/admin',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['admin']
  },
  {
    title: 'Dashboard',
    href: '/app/bk',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['guru_bk']
  },
  {
    title: 'Dashboard',
    href: '/app/siswa',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['siswa']
  },
  {
    title: 'Laporan Bullying',
    href: '/app/admin/reports',
    icon: <FileText className="w-5 h-5" />,
    roles: ['admin']
  },
  {
    title: 'Laporan Bullying',
    href: '/app/bk/reports',
    icon: <FileText className="w-5 h-5" />,
    roles: ['guru_bk']
  },
  {
    title: 'Buat Laporan',
    href: '/app/siswa/report',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: ['siswa']
  },
  {
    title: 'Riwayat Laporan',
    href: '/app/siswa/history',
    icon: <FileText className="w-5 h-5" />,
    roles: ['siswa']
  },
  {
    title: 'Rekap Laporan',
    href: '/app/admin/recap',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: ['admin']
  },
  {
    title: 'Rekap Laporan',
    href: '/app/bk/recap',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: ['guru_bk']
  },
  {
    title: 'Data Siswa',
    href: '/app/admin/students',
    icon: <Users className="w-5 h-5" />,
    roles: ['admin']
  },
  {
    title: 'User Management',
    href: '/app/admin/users',
    icon: <UserCircle className="w-5 h-5" />,
    roles: ['admin']
  },
  {
    title: 'Kategori Bullying',
    href: '/app/admin/categories',
    icon: <Settings className="w-5 h-5" />,
    roles: ['admin']
  }
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Determine role from path for mock purposes
  const role = location.pathname.includes('/admin') ? 'admin' : 
               location.pathname.includes('/bk') ? 'guru_bk' : 'siswa';

  const filteredNavItems = navItems.filter(item => item.roles.includes(role));

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50 font-[Plus_Jakarta_Sans]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-gray-100 shadow-sm">
        <div className="p-6 flex items-center gap-3 mb-6">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-100">
            <ShieldAlert className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-gray-900 tracking-tight">SIPEBUS</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {filteredNavItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                location.pathname === item.href
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
              )}
            >
              {item.icon}
              {item.title}
              {location.pathname === item.href && (
                <ChevronRight className="ml-auto w-4 h-4 opacity-70" />
              )}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-50">
          <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
              <AvatarImage src="https://picsum.photos/seed/user/200" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">
                {role === 'admin' ? 'Admin Sekolah' : role === 'guru_bk' ? 'Guru BK' : 'Siswa Sekolah'}
              </p>
              <p className="text-xs text-gray-500 truncate capitalize">{role.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72">
                <div className="p-6 flex items-center gap-3 mb-6">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <ShieldAlert className="text-white w-6 h-6" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 tracking-tight">SIPEBUS</span>
                </div>
                <nav className="px-4 space-y-1">
                  {filteredNavItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                        location.pathname === item.href
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                          : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
                      )}
                    >
                      {item.icon}
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">
              {filteredNavItems.find(item => item.href === location.pathname)?.title || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-blue-600 bg-gray-50 rounded-full">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            
            <div className="h-8 w-[1px] bg-gray-100 mx-2"></div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-2 hover:bg-gray-50 rounded-full">
                  <Avatar className="h-8 w-8 border border-gray-100">
                    <AvatarImage src="https://picsum.photos/seed/user/200" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-semibold text-gray-700 hidden md:block">Profil</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 mt-2">
                <DropdownMenuLabel className="font-bold text-gray-900">Akun Saya</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="rounded-xl py-2 cursor-pointer">
                  <UserCircle className="w-4 h-4 mr-2" /> Profil
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl py-2 cursor-pointer">
                  <Settings className="w-4 h-4 mr-2" /> Pengaturan
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="rounded-xl py-2 cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" /> Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
