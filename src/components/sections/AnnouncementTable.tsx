"use client";

import { useState } from "react";
import { Search, FileText, ChevronLeft, ChevronRight } from "lucide-react";

const rows = [
  {
    no: 1,
    notaris: "ELVICA FEBRIONA SALIM, S.H., M.Kn.",
    badanHukum: "PT BLUE SEFORA VENTURES",
    noAkta: "AHU-0036506.AH.01.01.TAHUN 2025",
    noTBN: "011120",
    tahun: "2026",
  },
  {
    no: 2,
    notaris: "ILMAN ASH SHIDDIQI ARDI FARDILLAH",
    badanHukum: "PT AULIA JAYA LAND",
    noAkta: "AHU-AH.01.09-00270097",
    noTBN: "011119",
    tahun: "2026",
  },
  {
    no: 3,
    notaris: "ENY YANUWIN",
    badanHukum: "PT ARKUNIKA KAYU NUSANTARA",
    noAkta: "0037099.AH.01.01.TAHUN 2026",
    noTBN: "011118",
    tahun: "2026",
  },
  {
    no: 4,
    notaris: "Muhamad Rizwan Zainuddin, SH",
    badanHukum: "YAYASAN NTRI SEMETRI MANDIRI",
    noAkta: "0011953.AH.01.04.TAHUN 2026",
    noTBN: "011139",
    tahun: "2026",
  },
  {
    no: 5,
    notaris: "Patrivi Handayani",
    badanHukum: "PT SAFARI WONDERS",
    noAkta: "0029094.AH.01.02.TAHUN 2026",
    noTBN: "011117",
    tahun: "2026",
  },
  {
    no: 6,
    notaris: "RISKA AMELIA PUTRI, S.H., M.Kn.",
    badanHukum: "PT GADING PRIMA SENTOSA",
    noAkta: "AHU-0041207.AH.01.01.TAHUN 2026",
    noTBN: "011116",
    tahun: "2026",
  },
  {
    no: 7,
    notaris: "BAMBANG HENDRA KUSUMA, S.H.",
    badanHukum: "CV MITRA BANGUN PERSADA",
    noAkta: "AHU-AH.01.09-00315482",
    noTBN: "011115",
    tahun: "2026",
  },
  {
    no: 8,
    notaris: "DEWI RAHAYU NINGSIH, S.H., M.Kn.",
    badanHukum: "PT KARYA BUMI LESTARI",
    noAkta: "0039812.AH.01.01.TAHUN 2026",
    noTBN: "011114",
    tahun: "2026",
  },
  {
    no: 9,
    notaris: "AHMAD FAUZI RAMADHAN, S.H.",
    badanHukum: "KOPERASI SIMPAN PINJAM MAJU BERSAMA",
    noAkta: "0018765.AH.01.07.TAHUN 2026",
    noTBN: "011113",
    tahun: "2026",
  },
  {
    no: 10,
    notaris: "SRI WAHYUNI HASTUTI, S.H., M.Kn.",
    badanHukum: "PT DELTA ENERGI NUSANTARA",
    noAkta: "AHU-0044590.AH.01.01.TAHUN 2026",
    noTBN: "011112",
    tahun: "2026",
  },
];

const TOTAL = 13634;
const PAGES = [1, 2, 3, 4, 5];

export default function AnnouncementTable() {
  const [activePage, setActivePage] = useState(1);

  return (
    <section id="pengumuman" className="bg-[#F5F7F8] pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">

          {/* Section title */}
          <h2 className="mb-6 text-base font-bold text-[#1F2937] md:text-lg">
            Pengumuman Badan Hukum Dalam Berita Negara / Tambahan Berita Negara
          </h2>

          {/* ── Filter form ─────────────────────────────────────────── */}
          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {/* Nama Notaris */}
            <div className="flex flex-col gap-1 lg:col-span-1">
              <label className="text-[11px] font-medium text-gray-500">
                Nama Notaris
              </label>
              <input
                type="text"
                placeholder="Cari nama notaris..."
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 focus:border-[#006B4F] focus:ring-1 focus:ring-[#006B4F]"
              />
            </div>

            {/* Badan Hukum */}
            <div className="flex flex-col gap-1 lg:col-span-1">
              <label className="text-[11px] font-medium text-gray-500">
                Badan Hukum
              </label>
              <input
                type="text"
                placeholder="Cari badan hukum..."
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 focus:border-[#006B4F] focus:ring-1 focus:ring-[#006B4F]"
              />
            </div>

            {/* Nomor TBN */}
            <div className="flex flex-col gap-1 lg:col-span-1">
              <label className="text-[11px] font-medium text-gray-500">
                Nomor TBN
              </label>
              <input
                type="text"
                placeholder="Cari nomor TBN..."
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 focus:border-[#006B4F] focus:ring-1 focus:ring-[#006B4F]"
              />
            </div>

            {/* Tahun Terbit */}
            <div className="flex flex-col gap-1 lg:col-span-1">
              <label className="text-[11px] font-medium text-gray-500">
                Tahun Terbit
              </label>
              <div className="flex items-center rounded-lg border border-gray-200 px-4 py-2.5 focus-within:border-[#006B4F] focus-within:ring-1 focus-within:ring-[#006B4F]">
                <input
                  type="text"
                  placeholder="Pilih tahun"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                />
                {/* Calendar icon hint */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-gray-400"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
            </div>

            {/* Cari button */}
            <div className="flex flex-col gap-1 lg:col-span-1">
              <label className="text-[11px] font-medium text-transparent select-none">
                &nbsp;
              </label>
              <button className="flex items-center justify-center gap-2 rounded-lg bg-[#006B4F] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#005B43]">
                <Search size={16} />
                Cari
              </button>
            </div>
          </div>

          {/* ── Table ───────────────────────────────────────────────── */}
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["No", "Notaris", "Badan Hukum", "No. & Tgl Akta", "No. TBN", "Tahun Terbit"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-xs font-semibold text-gray-700"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.no}
                    className="border-b border-gray-50 transition hover:bg-[#F5F7F8]"
                  >
                    {/* No */}
                    <td className="px-4 py-3 text-xs text-gray-500">{r.no}</td>

                    {/* Notaris */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#E6F4EF]">
                          <FileText size={13} className="text-[#006B4F]" />
                        </div>
                        <span className="text-xs font-medium text-gray-800">
                          {r.notaris}
                        </span>
                      </div>
                    </td>

                    {/* Badan Hukum */}
                    <td className="px-4 py-3 text-xs text-gray-700">
                      {r.badanHukum}
                    </td>

                    {/* No. & Tgl Akta */}
                    <td className="px-4 py-3 text-xs text-gray-700">
                      {r.noAkta}
                    </td>

                    {/* No. TBN – reference shows "39" in first sub-col then noTBN */}
                    <td className="px-4 py-3 text-xs text-gray-500">
                      <span className="mr-3">39</span>
                      <span className="font-semibold text-gray-700">{r.noTBN}</span>
                    </td>

                    {/* Tahun Terbit */}
                    <td className="px-4 py-3 text-xs font-semibold text-gray-700">
                      {r.tahun}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ── Pagination ──────────────────────────────────────────── */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              Menampilkan 1 - 10 dari {TOTAL.toLocaleString("id-ID")} item.
            </p>

            <div className="flex items-center gap-1">
              {/* Prev */}
              <button className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-gray-500 transition hover:border-[#006B4F] hover:text-[#006B4F]">
                <ChevronLeft size={15} />
              </button>

              {PAGES.map((p) => (
                <button
                  key={p}
                  onClick={() => setActivePage(p)}
                  className={`flex h-8 w-8 items-center justify-center rounded border text-xs font-semibold transition ${
                    activePage === p
                      ? "border-[#006B4F] bg-[#006B4F] text-white"
                      : "border-gray-200 text-gray-700 hover:border-[#006B4F] hover:text-[#006B4F]"
                  }`}
                >
                  {p}
                </button>
              ))}

              <span className="flex h-8 items-center px-1 text-xs text-gray-400">
                ...
              </span>

              <button className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-xs font-semibold text-gray-700 transition hover:border-[#006B4F] hover:text-[#006B4F]">
                1364
              </button>

              {/* Next */}
              <button className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-gray-500 transition hover:border-[#006B4F] hover:text-[#006B4F]">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}