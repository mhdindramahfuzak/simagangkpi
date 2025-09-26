import React, { useState } from "react";
// 1. Impor komponen Link dari Inertia
import { Head, Link } from '@inertiajs/react';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const divisions = [
    { title: "Bagian Umum", desc: "Mengatur dan melaksanakan penyusunan program kerja serta melaksanakan kesekretariatan." },
    { title: "Administrasi", desc: "Mengelola sistem kepegawaian, pendataan pegawai, serta pengendalian administrasi." },
    { title: "Statistik Sosial", desc: "Mengolah dan menyajikan data statistik kependudukan." },
    { title: "Statistik Produksi", desc: "Mengolah data produksi kilang dan kegiatan operasional." },
    { title: "Statistik Distribusi", desc: "Mengelola data distribusi serta pengendalian harga konsumsi." },
  ];

  const steps = [
    { number: "1", title: "Registrasi Akun", desc: "Buat akun dengan mengisi formulir pendaftaran." },
    { number: "2", title: "Lengkapi Profil", desc: "Isi data diri, pendidikan, dan upload berkas." },
    { number: "3", title: "Ajukan Lamaran", desc: "Pilih bagian sesuai bidang studi dan minat." },
    { number: "4", title: "Proses Seleksi", desc: "Tim akan menyeleksi berkas lamaran." },
    { number: "5", title: "Mulai Magang", desc: "Jika diterima, Anda bisa mengikuti program sesuai jadwal." },
  ];

  const faqs = [
    { q: "Berapa lama magang di KPI RU II?", a: "Program magang berlangsung 2–6 bulan tergantung kebutuhan." },
    { q: "Apakah magang bisa dikonversi ke SKS?", a: "Ya, dapat dikonversi sesuai ketentuan universitas masing-masing." },
    { q: "Apakah mendapat sertifikat resmi?", a: "Ya, setiap peserta yang lulus program akan mendapat sertifikat resmi." },
    { q: "Apakah ada benefit lain?", a: "Anda akan mendapatkan pengalaman industri energi, networking, dan mentorship." },
  ];

  return (
    <>
      <Head title="Program Magang KPI RU II" />
      <div className="font-sans text-gray-800">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <div className="flex items-center space-x-3">
              <img src="/images/logo.png" alt="Logo" className="h-10" />
              <span className="font-bold">Kilang Pertamina Internasional RU II</span>
            </div>
            {/* 2. Tombol diubah menjadi Link Inertia yang mengarah ke halaman login */}
            <Link href={route('login')} className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-medium">
              Masuk ke akun
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <section
          className="relative min-h-screen flex items-center justify-center text-white"
          style={{ backgroundImage: "url('/images/foto1.jpeg')", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-blue-900/70"></div>
          <div className="relative z-10 text-center px-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Program Magang <br /> Bersama Kilang Pertamina Internasional RU II <br /> Sungai Pakning
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
              Daftarkan diri Anda untuk mengikuti program magang yang ditawarkan oleh Kilang Pertamina Internasional RU II dan
              kembangkan potensi diri bersama statistik berpengalaman.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#alur" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">Alur Pendaftaran</a>
              <a href="#bagian" className="bg-white text-blue-800 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold">Lihat Program</a>
            </div>
          </div>
        </section>

        {/* Divisions */}
        <section id="bagian" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">Kenali fungsi bagian di KPI Sei Pakning</h2>
            <div className="grid md:grid-cols-5 gap-6">
              {divisions.map((div, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                  <div className="text-blue-600 text-3xl mb-4">❝</div>
                  <h3 className="font-semibold text-lg mb-2">{div.title}</h3>
                  <p className="text-sm text-gray-600">{div.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section
          className="relative py-20 text-white"
          style={{ backgroundImage: "url('/images/foto2.jpeg')", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Belum kenal dengan KPI?</h2>
            <p className="mb-8 leading-relaxed">
              Kilang Pertamina Internasional (PT KPI) adalah Subholding Refining & Petrochemical dari PT Pertamina (Persero) yang
              bertugas mengelola dan mengembangkan bisnis pengolahan minyak dan petrokimia di Indonesia.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">Lebih Lengkap</button>
          </div>
        </section>

        {/* Steps */}
        <section id="alur" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">Alur Pendaftaran Magang</h2>
            <div className="grid md:grid-cols-5 gap-6">
              {steps.map((s, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-md transition">
                  <div className="w-12 h-12 mx-auto flex items-center justify-center bg-blue-600 text-white rounded-full font-bold text-lg mb-4">
                    {s.number}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </div>
              ))}
            </div>
            {/* Tombol pendaftaran juga diubah menjadi Link ke halaman register */}
            <Link href={route('register')} className="mt-12 inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">
              Mulai Pendaftaran
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white shadow rounded-lg">
                  <button
                    className="w-full text-left px-6 py-4 flex justify-between items-center font-semibold"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.q}
                    <span>{openFaq === i ? "-" : "+"}</span>
                  </button>
                  {openFaq === i && <div className="px-6 pb-4 text-gray-600">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-12">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Badan Pusat Statistik Provinsi Riau</h3>
              <p className="text-gray-300">
                Jl. Pattimura No. 12, Pekanbaru <br />
                Telp: (0761) 21345 <br />
                Email: riau@bps.go.id
              </p>
            </div>
            <div className="text-gray-300 text-sm flex flex-col justify-center md:items-end">
              <p>© 2024 Badan Pusat Statistik. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

