import { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const mockReports = [
  {
    id: 'REP-001',
    title: 'Intimidasi di Kantin',
    date: '2026-04-08',
    victim: 'Budi Santoso',
    status: 'selesai',
    type: 'Verbal',
    isAnonymous: true
  },
  {
    id: 'REP-002',
    title: 'Pemalakan di Parkir',
    date: '2026-04-07',
    victim: 'Andi Wijaya',
    status: 'diproses',
    type: 'Fisik',
    isAnonymous: false
  },
  {
    id: 'REP-003',
    title: 'Cyber Bullying di Grup WA',
    date: '2026-04-05',
    victim: 'Siti Aminah',
    status: 'diterima',
    type: 'Cyber',
    isAnonymous: true
  },
  {
    id: 'REP-004',
    title: 'Ejekan di Kelas',
    date: '2026-04-03',
    victim: 'Roni Pratama',
    status: 'selesai',
    type: 'Verbal',
    isAnonymous: false
  }
];

export default function ReportList() {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'selesai':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Selesai
        </Badge>;
      case 'diproses':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <Clock className="w-3 h-3" /> Diproses
        </Badge>;
      default:
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Diterima
        </Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Daftar Laporan</h2>
          <p className="text-gray-500 mt-1">Kelola dan pantau semua laporan bullying yang masuk.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl font-bold h-12 px-6 shadow-lg shadow-blue-100">
          Export Data <ArrowUpRight className="ml-2 w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white rounded-3xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Laporan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">124</div>
            <p className="text-xs text-green-600 mt-1 font-medium">+12% dari bulan lalu</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white rounded-3xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Belum Selesai</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">16</div>
            <p className="text-xs text-red-600 mt-1 font-medium">Perlu tindakan segera</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white rounded-3xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Rata-rata Penanganan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2.4 Hari</div>
            <p className="text-xs text-blue-600 mt-1 font-medium">Meningkat 0.5 hari</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
        <CardHeader className="border-b border-gray-50 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Cari laporan, korban, atau ID..." 
                className="pl-10 h-11 rounded-xl border-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-xl h-11 border-gray-200 font-semibold">
                <Filter className="w-4 h-4 mr-2" /> Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent border-gray-50">
                <TableHead className="font-bold text-gray-700 py-4 pl-6">ID Laporan</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Kejadian</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Korban</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Tanggal</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Status</TableHead>
                <TableHead className="font-bold text-gray-700 py-4 text-right pr-6">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockReports.map((report) => (
                <TableRow key={report.id} className="hover:bg-gray-50/50 border-gray-50 transition-colors">
                  <TableCell className="font-mono text-xs font-bold text-blue-600 pl-6">{report.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-bold text-gray-900">{report.title}</p>
                      <p className="text-xs text-gray-500">{report.type}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-700">{report.victim}</span>
                      {report.isAnonymous && (
                        <Badge variant="outline" className="text-[10px] uppercase tracking-tighter py-0 px-1.5 border-gray-200 text-gray-400">Anonim</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm">{report.date}</TableCell>
                  <TableCell>{getStatusBadge(report.status)}</TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl p-2">
                        <DropdownMenuItem className="rounded-lg cursor-pointer">
                          <Eye className="w-4 h-4 mr-2" /> Lihat Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg cursor-pointer">
                          <CheckCircle2 className="w-4 h-4 mr-2" /> Update Status
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
