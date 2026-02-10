"use client";
import Link from "next/link";
import { Camera, Shield, Zap, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo & Title */}
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-600 text-white mb-4">
              <Shield className="w-10 h-10" />
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">
              ARCHI<span className="text-blue-600">GUARD</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-semibold">
              Sistem Deteksi Kerusakan Bangunan Realtime
            </p>
            <Badge variant="outline" className="text-sm px-4 py-1">
              Powered by AI Vision
            </Badge>
          </div>

          {/* Description */}
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Deteksi dan klasifikasi tingkat kerusakan bangunan pasca-bencana secara real-time 
            menggunakan teknologi AI untuk mempercepat respons bantuan logistik
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/scan">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6 rounded-xl shadow-lg">
                <Camera className="mr-2 w-5 h-5" />
                Mulai Scan Bangunan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-xl shadow-lg">
                Dashboard Admin
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
          <Card className="p-6 text-center space-y-4 border-2 hover:border-blue-200 transition-all hover:shadow-xl">
            <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 mx-auto flex items-center justify-center">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Deteksi Cepat</h3>
            <p className="text-slate-600 text-sm">
              Analisis kerusakan bangunan dalam hitungan detik menggunakan AI vision model
            </p>
          </Card>

          <Card className="p-6 text-center space-y-4 border-2 hover:border-blue-200 transition-all hover:shadow-xl">
            <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Klasifikasi Otomatis</h3>
            <p className="text-slate-600 text-sm">
              Grading otomatis: Rusak Ringan, Sedang, atau Berat dengan confidence score
            </p>
          </Card>

          <Card className="p-6 text-center space-y-4 border-2 hover:border-blue-200 transition-all hover:shadow-xl">
            <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-600 mx-auto flex items-center justify-center">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Geo-Tagging</h3>
            <p className="text-slate-600 text-sm">
              Pencatatan lokasi otomatis untuk pemetaan dan distribusi bantuan yang tepat sasaran
            </p>
          </Card>
        </div>

        {/* Stats/Info */}
        <div className="max-w-3xl mx-auto mt-16 p-8 bg-white/60 backdrop-blur rounded-2xl border border-slate-200">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-black text-blue-600">AI</div>
              <div className="text-sm text-slate-600 mt-1">Computer Vision</div>
            </div>
            <div>
              <div className="text-3xl font-black text-blue-600">&lt;3s</div>
              <div className="text-sm text-slate-600 mt-1">Response Time</div>
            </div>
            <div>
              <div className="text-3xl font-black text-blue-600">94%</div>
              <div className="text-sm text-slate-600 mt-1">Akurasi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2026 ArchiGuard - Disaster Response AI System</p>
        </div>
      </footer>
    </main>
  );
}