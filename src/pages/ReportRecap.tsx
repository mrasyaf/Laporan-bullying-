import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const dataByMonth = [
  { name: 'Jan', total: 12 },
  { name: 'Feb', total: 18 },
  { name: 'Mar', total: 15 },
  { name: 'Apr', total: 24 },
  { name: 'Mei', total: 20 },
  { name: 'Jun', total: 10 },
];

const dataByType = [
  { name: 'Verbal', value: 45, color: '#3b82f6' },
  { name: 'Fisik', value: 30, color: '#ef4444' },
  { name: 'Cyber', value: 15, color: '#8b5cf6' },
  { name: 'Sosial', value: 10, color: '#f59e0b' },
];

const dataByClass = [
  { name: 'Kelas 10', value: 35 },
  { name: 'Kelas 11', value: 45 },
  { name: 'Kelas 12', value: 20 },
];

export default function ReportRecap() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Rekap Laporan</h2>
          <p className="text-gray-500 mt-1">Statistik dan analisis data bullying di sekolah.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl h-11 border-gray-200 font-semibold">
            <Calendar className="w-4 h-4 mr-2" /> 6 Bulan Terakhir
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl font-bold h-11 px-6 shadow-lg shadow-blue-100">
            <Download className="mr-2 w-4 h-4" /> Download PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Chart */}
        <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Tren Laporan Bulanan</CardTitle>
            <CardDescription>Jumlah laporan yang masuk setiap bulan</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataByMonth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="total" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Type Distribution */}
        <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Distribusi Jenis Bullying</CardTitle>
            <CardDescription>Persentase berdasarkan kategori tindakan</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-4 flex flex-col md:flex-row items-center">
            <div className="flex-1 w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {dataByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-4 pr-8">
              {dataByType.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                    <span className="text-xs text-gray-500">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Laporan Berdasarkan Tingkat Kelas</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataByMonth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#3b82f6" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Ringkasan Cepat</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Kategori Terbanyak</p>
              <p className="text-lg font-bold text-gray-900">Bullying Verbal</p>
              <p className="text-sm text-gray-500 mt-1">45% dari total kasus</p>
            </div>
            <div className="p-4 rounded-2xl bg-red-50 border border-red-100">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Lokasi Rawan</p>
              <p className="text-lg font-bold text-gray-900">Kantin Sekolah</p>
              <p className="text-sm text-gray-500 mt-1">32 laporan terjadi di sini</p>
            </div>
            <div className="p-4 rounded-2xl bg-green-50 border border-green-100">
              <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Waktu Rawan</p>
              <p className="text-lg font-bold text-gray-900">Jam Istirahat</p>
              <p className="text-sm text-gray-500 mt-1">10:00 - 10:30 WIB</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
