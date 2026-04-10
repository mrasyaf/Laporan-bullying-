import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import ReportForm from './pages/ReportForm';
import ReportList from './pages/ReportList';
import UserManagement from './pages/UserManagement';
import ReportRecap from './pages/ReportRecap';
import { Toaster } from 'sonner';
import { ShieldAlert, ClipboardList, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

// Placeholder components for dashboard pages
const AdminDashboard = () => <div className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { label: 'Total Laporan', value: '124', color: 'bg-blue-600' },
      { label: 'Sedang Diproses', value: '12', color: 'bg-yellow-500' },
      { label: 'Selesai', value: '108', color: 'bg-green-500' },
      { label: 'Laporan Baru', value: '4', color: 'bg-red-500' },
    ].map((stat, i) => (
      <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
        <div className={`h-1 w-12 ${stat.color} rounded-full mt-4`}></div>
      </div>
    ))}
  </div>
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
    <h3 className="text-lg font-bold mb-6">Laporan Terbaru</h3>
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="flex items-center justify-between p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              #{item}
            </div>
            <div>
              <p className="font-bold text-gray-900">Bullying di Kantin</p>
              <p className="text-xs text-gray-500">Dilaporkan oleh: Anonim • 2 jam yang lalu</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">Diproses</span>
        </div>
      ))}
    </div>
  </div>
</div>;

const BKDashboard = () => <div className="space-y-6">
  <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
    <div className="relative z-10">
      <h2 className="text-3xl font-bold mb-2">Halo, Guru BK!</h2>
      <p className="text-blue-100 max-w-md">Ada 4 laporan baru yang memerlukan perhatian Anda hari ini. Mari kita ciptakan sekolah yang lebih aman.</p>
    </div>
    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold mb-6">Tugas Hari Ini</h3>
      <div className="space-y-4">
        {[1, 2].map((item) => (
          <div key={item} className="p-5 rounded-2xl border-2 border-dashed border-gray-100 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900">Tindak Lanjut Kasus #124</p>
              <p className="text-sm text-gray-500 mt-1">Siswa kelas 10-A melaporkan intimidasi di lapangan basket.</p>
              <button className="mt-3 text-sm font-bold text-blue-600 hover:underline">Lihat Detail</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold mb-6">Statistik Cepat</h3>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Laporan Selesai</span>
            <span className="font-bold">85%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-[85%]"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Kepuasan Penanganan</span>
            <span className="font-bold">92%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 w-[92%]"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>;

const SiswaDashboard = () => <div className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
        <ClipboardList className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold mb-2">Buat Laporan Baru</h3>
      <p className="text-gray-500 mb-6">Laporkan kejadian bullying yang kamu lihat atau alami secara aman.</p>
      <Link to="/app/siswa/report" className="w-full">
        <Button className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl h-12 font-bold">Mulai Melapor</Button>
      </Link>
    </div>
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6">
        <FileText className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold mb-2">Riwayat Laporan</h3>
      <p className="text-gray-500 mb-6">Pantau status dan perkembangan laporan yang telah kamu kirimkan.</p>
      <Link to="/app/siswa/history" className="w-full">
        <Button variant="outline" className="w-full rounded-xl h-12 font-bold border-2">Lihat Riwayat</Button>
      </Link>
    </div>
  </div>
  
  <div className="bg-red-50 border border-red-100 p-6 rounded-3xl">
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
        <ShieldAlert className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-bold text-red-900">Penting: Keamanan Kamu Prioritas Kami</h4>
        <p className="text-sm text-red-700 mt-1">Semua laporan yang kamu buat dilindungi dan identitasmu tidak akan dibocorkan tanpa izinmu. Kamu juga bisa memilih untuk melapor secara anonim.</p>
      </div>
    </div>
  </div>
</div>;

export default function App() {
  return (
    <Router>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/app/siswa" replace />} />
          
          {/* Admin Routes */}
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/reports" element={<ReportList />} />
          <Route path="admin/recap" element={<ReportRecap />} />
          <Route path="admin/students" element={<div className="bg-white p-8 rounded-3xl border border-gray-100">Halaman Data Siswa</div>} />
          <Route path="admin/users" element={<UserManagement />} />
          <Route path="admin/categories" element={<div className="bg-white p-8 rounded-3xl border border-gray-100">Halaman Kategori</div>} />
          
          {/* BK Routes */}
          <Route path="bk" element={<BKDashboard />} />
          <Route path="bk/reports" element={<ReportList />} />
          <Route path="bk/recap" element={<ReportRecap />} />
          
          {/* Siswa Routes */}
          <Route path="siswa" element={<SiswaDashboard />} />
          <Route path="siswa/report" element={<ReportForm />} />
          <Route path="siswa/history" element={<ReportList />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
