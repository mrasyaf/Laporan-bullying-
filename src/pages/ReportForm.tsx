import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Calendar, MapPin, User, FileText, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export default function ReportForm() {
  const [isAnonymous, setIsAnonymous] = useState('no');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success('Laporan berhasil dikirim!');
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Laporan Berhasil Terkirim</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Terima kasih atas keberanianmu melapor. Laporanmu telah kami terima dan akan segera ditindaklanjuti oleh tim BK. Kamu bisa memantau status laporanmu di halaman riwayat.
        </p>
        <div className="flex gap-4">
          <Button onClick={() => navigate('/app/siswa/history')} className="bg-blue-600 hover:bg-blue-700 rounded-xl px-8 h-12 font-bold">
            Lihat Riwayat
          </Button>
          <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-xl px-8 h-12 font-bold border-2">
            Buat Laporan Lain
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Buat Laporan Bullying</h2>
        <p className="text-gray-500 mt-2">Isi formulir di bawah ini dengan informasi yang sejujur-jujurnya.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="bg-blue-600 text-white pb-8">
            <CardTitle className="text-xl flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Informasi Pelapor
            </CardTitle>
            <CardDescription className="text-blue-100">
              Pilih apakah kamu ingin identitasmu diketahui atau tetap anonim.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            <div className="space-y-3">
              <Label className="text-base font-bold">Ingin melapor secara anonim?</Label>
              <Select value={isAnonymous} onValueChange={setIsAnonymous}>
                <SelectTrigger className="h-12 rounded-xl border-gray-200">
                  <SelectValue placeholder="Pilih opsi" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="no">Tidak (Nama saya akan terlihat)</SelectItem>
                  <SelectItem value="yes">Ya (Anonim - Nama saya disembunyikan)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 italic">
                * Meskipun anonim, laporanmu tetap akan diproses dengan serius.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {isAnonymous === 'no' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <div className="space-y-2">
                    <Label htmlFor="reporter_name">Nama Lengkap</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="reporter_name" placeholder="Masukkan nama lengkapmu" className="pl-10 h-12 rounded-xl border-gray-200" required />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" /> Detail Kejadian
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="victim_name">Nama Korban</Label>
                <Input id="victim_name" placeholder="Siapa korbannya?" className="h-12 rounded-xl border-gray-200" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="perpetrator_name">Nama Pelaku (Jika diketahui)</Label>
                <Input id="perpetrator_name" placeholder="Siapa pelakunya?" className="h-12 rounded-xl border-gray-200" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Lokasi Kejadian</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input id="location" placeholder="Contoh: Kantin, Lapangan" className="pl-10 h-12 rounded-xl border-gray-200" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Tanggal Kejadian</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input id="date" type="date" className="pl-10 h-12 rounded-xl border-gray-200" required />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi Kejadian</Label>
              <Textarea 
                id="description" 
                placeholder="Ceritakan apa yang terjadi secara detail..." 
                className="min-h-[150px] rounded-2xl border-gray-200 p-4"
                required 
              />
            </div>

            <div className="space-y-4">
              <Label>Bukti Kejadian (Opsional)</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 mb-4 transition-all">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-gray-900">Klik atau seret foto ke sini</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-4 pt-4">
          <Button 
            type="submit" 
            className="flex-1 h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 text-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Kirim Laporan Sekarang"
            )}
          </Button>
          <Button 
            type="button" 
            variant="outline" 
            className="h-14 px-8 rounded-2xl font-bold border-2 text-lg"
            onClick={() => navigate('/app/siswa')}
          >
            Batal
          </Button>
        </div>
      </form>
    </div>
  );
}
