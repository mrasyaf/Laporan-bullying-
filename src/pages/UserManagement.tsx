import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Shield, 
  User as UserIcon,
  Mail,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const mockUsers = [
  {
    id: '1',
    name: 'Budi Administrator',
    email: 'admin@school.com',
    role: 'admin',
    joined: '2026-01-15',
    avatar: 'https://picsum.photos/seed/admin/200'
  },
  {
    id: '2',
    name: 'Siti Guru BK',
    email: 'bk@school.com',
    role: 'guru_bk',
    joined: '2026-02-10',
    avatar: 'https://picsum.photos/seed/bk/200'
  },
  {
    id: '3',
    name: 'Rian Siswa',
    email: 'rian@school.com',
    role: 'siswa',
    joined: '2026-03-05',
    avatar: 'https://picsum.photos/seed/siswa/200'
  }
];

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <Shield className="w-3 h-3" /> Admin
        </Badge>;
      case 'guru_bk':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <UserIcon className="w-3 h-3" /> Guru BK
        </Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100 border-none px-3 py-1 rounded-full flex items-center gap-1">
          <UserIcon className="w-3 h-3" /> Siswa
        </Badge>;
    }
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddDialogOpen(false);
    toast.success('User baru berhasil ditambahkan');
  };

  const handleDeleteUser = (id: string) => {
    toast.error('User berhasil dihapus');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-500 mt-1">Kelola akses dan peran pengguna dalam sistem.</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl font-bold h-12 px-6 shadow-lg shadow-blue-100">
              <UserPlus className="mr-2 w-5 h-5" /> Tambah User
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Tambah User Baru</DialogTitle>
              <DialogDescription>
                Masukkan informasi user baru untuk memberikan akses ke sistem.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddUser} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input id="name" placeholder="Contoh: Ahmad Subarjo" className="h-12 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Sekolah</Label>
                <Input id="email" type="email" placeholder="nama@sekolah.sch.id" className="h-12 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Peran / Role</Label>
                <Select defaultValue="siswa">
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Pilih Role" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="admin">Admin Sekolah</SelectItem>
                    <SelectItem value="guru_bk">Guru BK</SelectItem>
                    <SelectItem value="siswa">Siswa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsAddDialogOpen(false)} className="rounded-xl h-12 font-bold">Batal</Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 px-8 font-bold">Simpan User</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden bg-white">
        <CardHeader className="border-b border-gray-50 p-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Cari nama atau email..." 
              className="pl-10 h-11 rounded-xl border-gray-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent border-gray-50">
                <TableHead className="font-bold text-gray-700 py-4 pl-6">User</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Role</TableHead>
                <TableHead className="font-bold text-gray-700 py-4">Bergabung</TableHead>
                <TableHead className="font-bold text-gray-700 py-4 text-right pr-6">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-gray-50/50 border-gray-50 transition-colors">
                  <TableCell className="pl-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-gray-100">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell className="text-gray-600 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {user.joined}
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl p-2">
                        <DropdownMenuItem className="rounded-lg cursor-pointer">
                          <Edit2 className="w-4 h-4 mr-2" /> Edit Data
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="rounded-lg cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Hapus User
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
