"use client";
import { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Building2, 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  ArrowLeft,
  Filter,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data untuk demo
const mockScans = [
  {
    id: 1,
    buildingName: "Perumahan Jl. Sumatera No. 45",
    grading: "Rusak Berat",
    confidence: "94%",
    location: { lat: -8.1684, lng: 113.7007 },
    timestamp: "2026-02-10 08:30",
    status: "pending",
    paket: "Tipe A (Tenda & Logistik Berat)",
    image: "/placeholder-1.jpg"
  },
  {
    id: 2,
    buildingName: "Ruko Jl. Gajah Mada",
    grading: "Rusak Sedang",
    confidence: "88%",
    location: { lat: -8.1704, lng: 113.7087 },
    timestamp: "2026-02-10 09:15",
    status: "processing",
    paket: "Tipe B (Sembako & Family Kit)",
    image: "/placeholder-2.jpg"
  },
  {
    id: 3,
    buildingName: "Gedung Perkantoran Blok C",
    grading: "Rusak Ringan",
    confidence: "97%",
    location: { lat: -8.1604, lng: 113.6987 },
    timestamp: "2026-02-10 09:45",
    status: "completed",
    paket: "Tipe C (Sembako & Obat)",
    image: "/placeholder-3.jpg"
  },
  {
    id: 4,
    buildingName: "Rumah Warga Jl. Diponegoro",
    grading: "Rusak Berat",
    confidence: "91%",
    location: { lat: -8.1724, lng: 113.7107 },
    timestamp: "2026-02-10 10:20",
    status: "pending",
    paket: "Tipe A (Tenda & Logistik Berat)",
    image: "/placeholder-4.jpg"
  },
  {
    id: 5,
    buildingName: "SD Negeri 3 Jember",
    grading: "Rusak Sedang",
    confidence: "89%",
    location: { lat: -8.1644, lng: 113.7047 },
    timestamp: "2026-02-10 11:00",
    status: "processing",
    paket: "Tipe B (Sembako & Family Kit)",
    image: "/placeholder-5.jpg"
  }
];

export default function DashboardPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredScans = filterStatus === "all" 
    ? mockScans 
    : mockScans.filter(scan => scan.status === filterStatus);

  const stats = {
    total: mockScans.length,
    pending: mockScans.filter(s => s.status === "pending").length,
    processing: mockScans.filter(s => s.status === "processing").length,
    completed: mockScans.filter(s => s.status === "completed").length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Menunggu</Badge>;
      case "processing":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Diproses</Badge>;
      case "completed":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Selesai</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getGradingColor = (grading: string) => {
    if (grading.includes("Berat")) return "text-red-600 bg-red-50 border-red-200";
    if (grading.includes("Sedang")) return "text-orange-600 bg-orange-50 border-orange-200";
    return "text-green-600 bg-green-50 border-green-200";
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-black text-slate-900">Dashboard Logistik</h1>
                <p className="text-sm text-slate-600">Monitoring & Distribusi Bantuan</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">{stats.total}</p>
                <p className="text-xs text-slate-600">Total Scan</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">{stats.pending}</p>
                <p className="text-xs text-slate-600">Menunggu</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">{stats.processing}</p>
                <p className="text-xs text-slate-600">Diproses</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">{stats.completed}</p>
                <p className="text-xs text-slate-600">Selesai</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Peta Lokasi Bangunan
                </h2>
              </div>
              <div className="aspect-video bg-slate-200 rounded-lg overflow-hidden relative">
                {/* Simple embedded map - using Google Maps static or iframe */}
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126184.85569745984!2d113.62270754257812!3d-8.170466900000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd695b617d8f623%3A0xf6c4437632474338!2sJember%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
                
                {/* Overlay pins */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-lg shadow-lg text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Rusak Berat</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span>Rusak Sedang</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>Rusak Ringan</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Filter & List */}
            <div className="flex gap-2 flex-wrap">
              <Button 
                variant={filterStatus === "all" ? "default" : "outline"} 
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                Semua
              </Button>
              <Button 
                variant={filterStatus === "pending" ? "default" : "outline"} 
                size="sm"
                onClick={() => setFilterStatus("pending")}
              >
                <Clock className="w-3 h-3 mr-1" />
                Menunggu
              </Button>
              <Button 
                variant={filterStatus === "processing" ? "default" : "outline"} 
                size="sm"
                onClick={() => setFilterStatus("processing")}
              >
                <Package className="w-3 h-3 mr-1" />
                Diproses
              </Button>
              <Button 
                variant={filterStatus === "completed" ? "default" : "outline"} 
                size="sm"
                onClick={() => setFilterStatus("completed")}
              >
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Selesai
              </Button>
            </div>

            {/* Building List */}
            <div className="space-y-3">
              {filteredScans.map((scan) => (
                <Card key={scan.id} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg bg-slate-200 flex-shrink-0 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-slate-500">
                        <Building2 className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-bold text-slate-900 text-sm mb-1">{scan.buildingName}</h3>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {scan.location.lat.toFixed(4)}, {scan.location.lng.toFixed(4)}
                          </p>
                        </div>
                        {getStatusBadge(scan.status)}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={`text-xs ${getGradingColor(scan.grading)} border`}>
                          {scan.grading}
                        </Badge>
                        <span className="text-xs text-slate-500">• {scan.confidence}</span>
                        <span className="text-xs text-slate-500">• {scan.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-2">{scan.paket}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar - Quick Actions & Summary */}
          <div className="space-y-4">
            <Card className="p-4">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Prioritas Tinggi
              </h3>
              <div className="space-y-3">
                {mockScans
                  .filter(s => s.grading === "Rusak Berat" && s.status === "pending")
                  .map(scan => (
                    <div key={scan.id} className="p-3 bg-red-50 rounded-lg border border-red-100">
                      <p className="text-sm font-semibold text-slate-900 mb-1">{scan.buildingName}</p>
                      <p className="text-xs text-slate-600">{scan.paket}</p>
                      <Button size="sm" className="w-full mt-2 bg-red-600 hover:bg-red-700">
                        Proses Sekarang
                      </Button>
                    </div>
                  ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-bold text-slate-900 mb-4">Distribusi Paket</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-sm text-slate-600">Paket Tipe A</span>
                  <span className="font-bold text-slate-900">
                    {mockScans.filter(s => s.paket.includes("Tipe A")).length}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-sm text-slate-600">Paket Tipe B</span>
                  <span className="font-bold text-slate-900">
                    {mockScans.filter(s => s.paket.includes("Tipe B")).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Paket Tipe C</span>
                  <span className="font-bold text-slate-900">
                    {mockScans.filter(s => s.paket.includes("Tipe C")).length}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <h3 className="font-bold text-slate-900 mb-2">Aksi Cepat</h3>
              <Link href="/scan">
                <Button className="w-full mb-2 bg-blue-600 hover:bg-blue-700">
                  Scan Bangunan Baru
                </Button>
              </Link>
              <Button variant="outline" className="w-full">
                Generate Laporan
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
