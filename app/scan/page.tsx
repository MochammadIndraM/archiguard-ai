"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Camera, MapPin, Search, Loader2, RefreshCw, CheckCircle2, Upload, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGeolocation } from "@/hooks/useGeolocation";

export default function ScanPage() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ grading: string; confidence: string; action: string } | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanMode, setScanMode] = useState<"camera" | "upload">("camera");

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { coords, getPosition } = useGeolocation();

  // Aktifkan Kamera Otomatis saat halaman dibuka
  useEffect(() => {
    if (scanMode === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [scanMode]);

  const startCamera = async () => {
    try {
      // Coba ambil kamera belakang dulu
      const constraints = {
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true; // Penting untuk autoplay
        // Tambahkan ini agar video pasti ter-play
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            videoRef.current.play().catch(err => console.error('Play error:', err));
            // Set dimensions explicitly after metadata loaded
            console.log('Video dimensions:', videoRef.current.videoWidth, 'x', videoRef.current.videoHeight);
          }
        };
        setIsCameraActive(true);
        setCameraError(null);
      }
    } catch (err: any) {
      console.error("Gagal akses kamera:", err);
      
      // Jika gagal (mungkin karena laptop gak punya kamera belakang), coba apa saja
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream;
          videoRef.current.muted = true;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(err => console.error('Play error:', err));
          };
          setIsCameraActive(true);
          setCameraError(null);
        }
      } catch (fallbackErr: any) {
        console.error("Fallback camera failed:", fallbackErr);
        
        // Pesan error berdasarkan tipe error
        if (fallbackErr.name === 'NotAllowedError') {
          setCameraError("Akses kamera ditolak. Izinkan kamera di browser.");
        } else if (fallbackErr.name === 'NotFoundError') {
          setCameraError("Kamera tidak ditemukan pada perangkat ini.");
        } else if (fallbackErr.name === 'NotSupportedError' || !navigator.mediaDevices) {
          setCameraError("⚠️ Akses via localhost:3000 untuk gunakan kamera");
        } else {
          setCameraError("Gagal akses kamera: " + fallbackErr.message);
        }
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL("image/jpeg");
      setImage(dataUrl);
      getPosition(); // Ambil koordinat Jember otomatis
      stopCamera();
      setIsCameraActive(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        getPosition(); // Ambil koordinat
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const simulateAI = () => {
    setLoading(true);
    setTimeout(() => {
      const outcomes = [
        { grading: "Rusak Berat", confidence: "94%", action: "Distribusi Paket Tipe A (Tenda & Logistik Berat)" },
        { grading: "Rusak Sedang", confidence: "88%", action: "Distribusi Paket Tipe B (Sembako & Family Kit)" },
        { grading: "Rusak Ringan", confidence: "97%", action: "Distribusi Paket Tipe C (Sembako & Obat)" },
      ];
      setResult(outcomes[Math.floor(Math.random() * outcomes.length)]);
      setLoading(false);
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">ARCHI<span className="text-blue-600">GUARD</span></h1>
          <Badge variant="outline" className="mt-1">Disaster Response AI</Badge>
        </div>

        {/* Mode Selector */}
        {!image && (
          <div className="flex gap-2 p-1 bg-white rounded-xl border-2 border-slate-200">
            <button
              onClick={() => setScanMode("camera")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                scanMode === "camera"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Camera className="w-4 h-4" />
              Scan Langsung
            </button>
            <button
              onClick={() => setScanMode("upload")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                scanMode === "upload"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Upload className="w-4 h-4" />
              Upload Foto
            </button>
          </div>
        )}

        {/* Live Camera / Preview Card */}
        <Card className="relative aspect-[3/4] overflow-hidden bg-black shadow-2xl rounded-3xl border-0">
          {!image ? (
            <div className="relative w-full h-full">
              {scanMode === "camera" ? (
                <>
                  {cameraError ? (
                    <div className="flex items-center justify-center h-full p-6 text-center">
                      <div>
                        <Camera className="w-12 h-12 text-white/50 mx-auto mb-3" />
                        <p className="text-white/80 text-sm">{cameraError}</p>
                        <Button 
                          variant="outline" 
                          className="mt-4"
                          onClick={startCamera}
                        >
                          Coba Lagi
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="w-full h-full object-cover scale-x-[-1] md:scale-x-100"
                      />
                      <div className="absolute inset-0 border-[2px] border-white/20 m-6 rounded-2xl pointer-events-none"></div>
                      <Button
                        onClick={capturePhoto}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-white hover:bg-slate-200 border-4 border-slate-300 p-0"
                      >
                        <div className="w-12 h-12 rounded-full border-2 border-slate-900"></div>
                      </Button>
                    </>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <div 
                    onClick={triggerFileInput}
                    className="cursor-pointer hover:scale-105 transition-transform"
                  >
                    <div className="w-20 h-20 rounded-full bg-blue-600 text-white mx-auto mb-4 flex items-center justify-center">
                      <ImagePlus className="w-10 h-10" />
                    </div>
                    <p className="text-white text-lg font-semibold mb-2">Pilih Foto Bangunan</p>
                    <p className="text-white/60 text-sm mb-6">Tap untuk upload dari galeri</p>
                    <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                      <Upload className="mr-2 w-4 h-4" />
                      Pilih File
                    </Button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              )}
            </div>
          ) : (
            <img src={image} alt="Captured" className="h-full w-full object-cover" />
          )}
        </Card>

        {/* Hidden Canvas for Processing */}
        <canvas ref={canvasRef} className="hidden" />

        {/* UI Actions */}
        <div className="space-y-4">
          {image && !result && (
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-12" onClick={() => { setImage(null); if(scanMode === "camera") startCamera(); }}>
                <RefreshCw className="mr-2 w-4 h-4" /> Ulangi
              </Button>
              <Button className="flex-[2] h-12 bg-blue-600" onClick={simulateAI} disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
                Analisis AI
              </Button>
            </div>
          )}

          {result && (
            <Card className="p-5 border-l-4 border-l-green-500 animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-green-600 w-5 h-5" />
                <span className="text-xs font-bold text-green-600 uppercase">Analisis Selesai</span>
              </div>
              <h2 className="text-3xl font-black text-slate-900">{result.grading}</h2>
              <p className="text-sm text-slate-600 mt-2 mb-4 font-medium">{result.action}</p>

              <div className="flex flex-col gap-2">
                <Button className="w-full bg-slate-900">Proses Logistik</Button>
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full" size="sm">
                    Lihat Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => { setImage(null); setResult(null); if(scanMode === "camera") startCamera(); }}>
                  Scan Bangunan Lain
                </Button>
              </div>
            </Card>
          )}

          {coords && (
            <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-slate-400 bg-white/50 py-1 rounded-full">
              <MapPin size={10} /> Jember: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
