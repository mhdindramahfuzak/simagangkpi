import React, { useState, useEffect } from "react";
import { Head, Link } from '@inertiajs/react';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const divisions = [
    { 
      title: "Bagian Umum & SDM", 
      desc: "Mengelola administrasi, sumber daya manusia, serta program kerja kesekretariatan untuk mendukung operasional kilang.",
      icon: (
        <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      )
    },
    { 
      title: "Teknik & Engineering", 
      desc: "Merancang, menganalisis, dan mengawasi integritas teknis serta rekayasa seluruh fasilitas produksi kilang.",
      icon: (
        <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
      )
    },
    { 
      title: "Operasi & Produksi", 
      desc: "Mengendalikan proses pengolahan minyak mentah menjadi produk bernilai tinggi sesuai target produksi dan standar mutu.",
      icon: (
        <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
        </svg>
      )
    },
    { 
      title: "Keuangan & Komersial", 
      desc: "Mengelola aspek finansial, anggaran, dan strategi komersial untuk memastikan keberlanjutan bisnis perusahaan.",
      icon: (
        <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H3.75v1.5H1.5m1.5 0h3v3.75c0 .414.336.75.75.75s.75-.336.75-.75V6h3m-6 0h.008v.008H3.75V6zM15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    { 
      title: "HSE & Lingkungan", 
      desc: "Memastikan standar tertinggi kesehatan, keselamatan kerja, dan perlindungan lingkungan di seluruh area operasional.",
      icon: (
        <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      )
    }
  ];

  const steps = [
    { 
      number: "1", 
      title: "Registrasi Akun", 
      desc: "Buat akun Anda dengan mengisi data diri dan alamat email yang valid.",
      color: "bg-gradient-to-br from-red-500 to-red-600"
    },
    { 
      number: "2", 
      title: "Lengkapi Profil", 
      desc: "Isi profil Anda selengkap mungkin, termasuk riwayat pendidikan dan keahlian.",
      color: "bg-gradient-to-br from-orange-500 to-orange-600"
    },
    { 
      number: "3", 
      title: "Pilih Posisi & Ajukan", 
      desc: "Pilih bagian yang paling sesuai dengan minat dan latar belakang studi Anda.",
      color: "bg-gradient-to-br from-yellow-500 to-yellow-600"
    },
    { 
      number: "4", 
      title: "Proses Seleksi", 
      desc: "Tim rekrutmen kami akan meninjau dan melakukan seleksi terhadap berkas Anda.",
      color: "bg-gradient-to-br from-green-500 to-green-600"
    },
    { 
      number: "5", 
      title: "Mulai Magang", 
      desc: "Selamat! Jika diterima, Anda akan memulai perjalanan profesional Anda bersama kami.",
      color: "bg-gradient-to-br from-blue-500 to-blue-600"
    }
  ];

  const faqs = [
    { 
      q: "Apa saja persyaratan umum untuk magang di PT KPI?", 
      a: "Peserta harus merupakan mahasiswa aktif minimal semester 5 atau fresh graduate (maksimal 6 bulan), memiliki IPK minimal 3.00, dan berasal dari jurusan yang relevan dengan kebutuhan industri kami." 
    },
    { 
      q: "Berapa lama durasi program magang?", 
      a: "Durasi program magang umumnya berlangsung antara 3 hingga 6 bulan, namun dapat disesuaikan dengan kebutuhan proyek atau kebijakan dari universitas." 
    },
    { 
      q: "Apakah program magang ini dapat dikonversi menjadi SKS?", 
      a: "Tentu. Kami mendukung program Merdeka Belajar Kampus Merdeka (MBKM). Konversi SKS dapat dilakukan sesuai dengan kebijakan dan persetujuan dari masing-masing perguruan tinggi." 
    },
    { 
      q: "Benefit apa saja yang akan didapatkan peserta magang?", 
      a: "Selain pengalaman kerja langsung di industri energi, Anda akan mendapatkan sertifikat resmi, uang saku, bimbingan dari mentor profesional, serta kesempatan memperluas jaringan." 
    }
  ];

  const benefits = [
    { 
      title: "Pengalaman Industri Nyata",
      desc: "Bekerja langsung dengan teknologi dan proses terdepan di industri energi",
      icon: "🏭"
    },
    { 
      title: "Mentorship Profesional",
      desc: "Bimbingan dari para ahli dengan pengalaman puluhan tahun",
      icon: "👨‍🏫"
    },
    { 
      title: "Sertifikat Resmi",
      desc: "Sertifikat yang diakui industri untuk menunjang karir Anda",
      icon: "📜"
    },
    { 
      title: "Networking Luas",
      desc: "Kesempatan membangun jaringan dengan profesional energi nasional",
      icon: "🤝"
    }
  ];

  return (
    <>
      <Head title="Program Magang | PT Kilang Pertamina Internasional" />
      <div className="font-sans text-gray-800 overflow-x-hidden">
        {/* Navbar */}
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-xl' : 'bg-white/10 backdrop-blur-sm'
        }`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div className="hidden md:block">
                <span className={`font-bold text-lg transition-colors ${
                  isScrolled ? 'text-gray-800' : 'text-white'
                }`}>
                  Program Magang KPI
                </span>
                <div className={`text-sm transition-colors ${
                  isScrolled ? 'text-gray-600' : 'text-gray-200'
                }`}>
                  RU II Sei Pakning
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-6">
                <a href="#tentang" className={`hover:text-red-500 transition-colors ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}>Tentang</a>
                <a href="#bagian" className={`hover:text-red-500 transition-colors ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}>Divisi</a>
                <a href="#alur" className={`hover:text-red-500 transition-colors ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}>Alur</a>
                <a href="#faq" className={`hover:text-red-500 transition-colors ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}>FAQ</a>
              </div>
              <Link href="/login" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Masuk
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-indigo-900/85 to-purple-900/80"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/images/gedung-kpi.jpg')" }}
          ></div>
          
          {/* Animated particles background */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-20 w-3 h-3 bg-red-400/30 rounded-full animate-bounce"></div>
            <div className="absolute bottom-32 left-32 w-2 h-2 bg-blue-400/40 rounded-full animate-ping"></div>
            <div className="absolute bottom-48 right-16 w-1 h-1 bg-white/30 rounded-full animate-pulse"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
            <div className="mb-8 inline-block">
              <span className="bg-gradient-to-r from-red-400 to-orange-400 text-transparent bg-clip-text font-semibold text-lg tracking-wide">
                #BangunKarirEnergimu
              </span>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-8">
              <span className="block">Wujudkan Impianmu</span>
              <span className="block bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 text-transparent bg-clip-text">
                Bersama PT KPI
              </span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-gray-200 font-light">
              Bergabunglah dalam program magang terdepan di industri energi nasional. 
              Kembangkan keahlian, bangun jaringan, dan mulai karir cemerlang Anda.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/register" className="group relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25">
                <span className="relative z-10">Daftar Sekarang</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
              <a href="#bagian" className="group bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="flex items-center justify-center space-x-2">
                  <span>Jelajahi Divisi</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>
            
            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: "50+", label: "Peserta/Tahun" },
                { number: "5", label: "Divisi Tersedia" },
                { number: "3-6", label: "Bulan Program" },
                { number: "100%", label: "Dapat Sertifikat" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text mb-6">
                Mengapa Memilih Program Magang Kami?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Dapatkan pengalaman tak terlupakan yang akan mengubah masa depan karir Anda
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, i) => (
                <div key={i} className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divisions Section */}
        <section id="bagian" className="py-20 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50"></div>
          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-800 to-indigo-800 text-transparent bg-clip-text mb-6">
                Lima Divisi Unggulan
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Temukan passion dan keahlian Anda di divisi yang sesuai dengan minat dan latar belakang studi
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {divisions.map((div, i) => (
                <div key={i} className="group relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-blue-600 mb-6 group-hover:text-indigo-600 transition-colors duration-300 group-hover:scale-110 transform transition-transform">
                      {div.icon}
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-gray-800 group-hover:text-blue-800 transition-colors">
                      {div.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{div.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="tentang" className="relative py-24 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
            style={{ backgroundImage: "url('/images/suasana-kantor.jpg')" }}
          ></div>
          
          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8">
                  <span className="block">Tentang</span>
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 text-transparent bg-clip-text">
                    PT Kilang Pertamina Internasional
                  </span>
                </h2>
                <p className="mb-8 leading-relaxed text-gray-200 text-lg">
                  Sebagai subholding Refining & Petrochemical PT Pertamina (Persero), 
                  PT KPI memiliki peran strategis dalam mengelola kilang-kilang di Indonesia 
                  dan menjadi pemain utama dalam bisnis pengolahan minyak dan petrokimia di tingkat global.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    "Teknologi pengolahan terdepan",
                    "Standar keselamatan internasional", 
                    "Komitmen terhadap lingkungan",
                    "Pengembangan SDM berkelanjutan"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-200">{item}</span>
                    </div>
                  ))}
                </div>
                <a 
                  href="https://www.kilangpertamina.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group inline-flex items-center space-x-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <span>Pelajari Lebih Lanjut</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 text-center">RU II Sei Pakning</h3>
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <div className="text-3xl font-bold text-red-400 mb-2">125,000</div>
                      <div className="text-sm text-gray-300">BPSD Kapasitas</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-orange-400 mb-2">40+</div>
                      <div className="text-sm text-gray-300">Tahun Beroperasi</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-yellow-400 mb-2">1000+</div>
                      <div className="text-sm text-gray-300">Karyawan</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-400 mb-2">15+</div>
                      <div className="text-sm text-gray-300">Produk Utama</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section id="alur" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-800 to-indigo-800 text-transparent bg-clip-text mb-6">
                Alur Pendaftaran
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Lima langkah mudah menuju pengalaman magang yang mengubah hidup
              </p>
            </div>
            
            <div className="relative">
              {/* Connection line for desktop */}
              <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-red-200 via-orange-200 via-yellow-200 via-green-200 to-blue-200 mx-32"></div>
              
              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
                {steps.map((step, i) => (
                  <div key={i} className="relative group">
                    <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10">
                        <div className={`w-20 h-20 mx-auto flex items-center justify-center ${step.color} text-white rounded-2xl font-bold text-3xl mb-6 group-hover:scale-110 transform transition-all duration-300 shadow-lg`}>
                          {step.number}
                        </div>
                        <h3 className="font-bold text-xl mb-4 text-gray-800 group-hover:text-blue-800 transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                    
                    {/* Arrow for desktop */}
                    {i < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-24 -right-4 transform translate-x-full">
                        <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-16">
              <Link 
                href="/register" 
                className="group inline-flex items-center space-x-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-10 py-4 rounded-2xl font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
              >
                <span>Mulai Pendaftaran</span>
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Temukan jawaban atas pertanyaan yang sering diajukan seputar program magang kami
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className="group bg-white shadow-lg hover:shadow-xl rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300">
                  <button
                    className="w-full text-left px-8 py-6 flex justify-between items-center font-semibold text-gray-800 hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-lg pr-4">{faq.q}</span>
                    <div className={`transform transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}>
                      <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-8 pb-6 pt-2 text-gray-600 leading-relaxed border-t border-gray-100 bg-gradient-to-r from-gray-50/50 to-blue-50/50">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-6">Masih ada pertanyaan lain?</p>
              <a 
                href="mailto:info@kilangpertamina.com" 
                className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Hubungi Kami</span>
              </a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-red-600 via-red-700 to-orange-600 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-orange-400/20 rounded-full blur-2xl"></div>
          </div>
          
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Siap Memulai Perjalanan Karirmu?
            </h2>
            <p className="text-xl mb-10 text-red-100 leading-relaxed">
              Bergabunglah dengan ribuan mahasiswa yang telah merasakan pengalaman tak terlupakan bersama PT KPI
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/register" 
                className="group bg-white text-red-600 hover:bg-gray-100 px-10 py-4 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Daftar Sekarang</span>
                  <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <Link 
                href="/login" 
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-red-600 px-10 py-4 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105"
              >
                Sudah Punya Akun?
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              {/* Company Info */}
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">K</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">PT Kilang Pertamina Internasional</h3>
                    <p className="text-gray-400">RU II Sei Pakning</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                  Memimpin industri energi nasional dengan inovasi berkelanjutan dan komitmen terhadap keunggulan operasional.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-300">Sungai Pakning, Kabupaten Bengkalis, Riau</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-300">info@kilangpertamina.com</span>
                  </div>
                </div>
              </div>
              
              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-6">Navigasi</h4>
                <ul className="space-y-3">
                  <li><a href="#tentang" className="text-gray-300 hover:text-white transition-colors">Tentang Kami</a></li>
                  <li><a href="#bagian" className="text-gray-300 hover:text-white transition-colors">Divisi</a></li>
                  <li><a href="#alur" className="text-gray-300 hover:text-white transition-colors">Alur Pendaftaran</a></li>
                  <li><a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
                </ul>
              </div>
              
              {/* Program Links */}
              <div>
                <h4 className="text-lg font-semibold mb-6">Program</h4>
                <ul className="space-y-3">
                  <li><Link href="/register" className="text-gray-300 hover:text-white transition-colors">Daftar Magang</Link></li>
                  <li><Link href="/login" className="text-gray-300 hover:text-white transition-colors">Portal Peserta</Link></li>
                  <li><a href="https://www.kilangpertamina.com" className="text-gray-300 hover:text-white transition-colors">Website Resmi</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Kontak</a></li>
                </ul>
              </div>
            </div>
            
            {/* Bottom Footer */}
            <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © {new Date().getFullYear()} PT Kilang Pertamina Internasional. All rights reserved.
              </p>
              <div className="flex items-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Privacy Policy</span>
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Terms of Service</span>
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Floating Action Button */}
        <div className="fixed bottom-8 right-8 z-40">
          <Link 
            href="/register" 
            className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white p-4 rounded-full shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="sr-only">Daftar Magang</span>
          </Link>
        </div>
      </div>
    </>
  );
}