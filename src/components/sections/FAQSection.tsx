const faqs = [
  {
    question: "Bagaimana Tata Cara Pendaftaran Berita Negara untuk Pendirian dan Perubahan Badan Hukum?",
    answer: `Per tanggal 24 Juli 2019 pendaftaran Berita Negara sudah melalui online di (beritanegara.co.id)

CARA PENDAFTARAN BN PENDIRIAN & PERUBAHAN

1. Buka website beritanegara.co.id
2. Klik menu Pengajuan BN TBN lalu Login
3. Apabila belum mempunyai akun silahkan lakukan pendaftaran Akun
4. Pilih menu Pengajuan lanjut pilih Pengajuan Baru
5. Lakukan seluruh tahapan input data Badan Hukum serta lampirkan SK dalam format file PDF serta Akta dalam format file word
6. Klik menu Kirim Formulir
7. Lakukan pembayaran atas invoice/perintah bayar yang dikeluarkan oleh aplikasi
8. Sertipikat penomoran dapat didownload ketika pembayaran telah dilakukan
9. Hasil cetakan akan dikirimkan pada alamat yang tertera saat pengajuan`,
  },
  {
    question: "Bagaimana cara mencari pengumuman BN/TBN?",
    answer: `Anda dapat menggunakan fitur pencarian pada portal dengan memasukkan kata kunci, antara lain:

1. Nama badan hukum (PT, Yayasan, Koperasi, CV)
2. Nomor pengumuman Berita Negara
3. Nomor Tambahan Berita Negara (TBN)
4. Tanggal terbit pengumuman
5. Nama notaris yang menangani

Hasil pencarian akan menampilkan daftar pengumuman yang sesuai beserta dokumen digitalnya.`,
  },
  {
    question: "Apakah data pengumuman bisa diakses secara online?",
    answer: `Ya, data pengumuman dapat diakses secara online melalui portal digital BNRI. Ketentuan akses:

1. Data pengumuman BN/TBN yang telah diterbitkan dapat diakses secara publik
2. Pencarian tersedia berdasarkan nama badan hukum dan nomor akta
3. Dokumen cetak tersedia dalam format digital (PDF)
4. Arsip digital tersedia untuk penerbitan mulai tahun tertentu sesuai ketersediaan data
5. Layanan 24 jam tanpa perlu login untuk pencarian dasar`,
  },
  {
    question: "Siapa yang dapat menggunakan layanan ini?",
    answer: `Layanan BNRI dapat digunakan oleh berbagai pihak, meliputi:

1. Masyarakat umum yang membutuhkan informasi pengumuman resmi
2. Notaris yang mengajukan permohonan BN/TBN untuk kliennya
3. Instansi pemerintah yang memerlukan data verifikasi badan hukum
4. Pengusaha atau badan hukum yang ingin mengecek status pengumuman
5. Mahasiswa, akademisi, dan peneliti yang memerlukan data resmi`,
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-[#F5F7F8] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="mb-3 inline-block rounded-full bg-[#E6F4EF] px-4 py-2 text-sm font-semibold text-[#006B4F]">
            FAQ
          </span>

          <h2 className="text-3xl font-bold text-[#1F2937] md:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>

          {/* Gold accent */}
          <div className="mt-3 h-1 w-12 rounded-full bg-[#F4B942]" />

          <p className="mt-4 text-gray-600">
            Temukan jawaban dari beberapa pertanyaan umum seputar layanan dan
            publikasi BNRI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-transparent bg-[#F5F7F8] p-6 shadow-sm transition open:border-[#009970] open:bg-white"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-[#1F2937]">
                <div className="flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-2xl text-[#006B4F] transition group-open:rotate-45">
                    +
                  </span>
                </div>
              </summary>

              <p className="mt-4 whitespace-pre-line leading-8 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}