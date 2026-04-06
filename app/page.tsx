
export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F5F9] p-4 md:p-8 lg:p-12 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* SIDEBAR - Kartu Profil */}
        <aside className="w-full lg:w-[350px] shrink-0">
          <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded[32px] p-8 shadow-sm border border-purple-400 sticky top-12bg-gradient-to-br from-blue-500 to purple-500 rounded-[32px] p-8 shadow-sm border border-white sticky top-12">
            {/* Foto Profil */}
            <div className="flex justify-center mb-6">
              <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-lg">
                <img 
                 src="/WhatsApp Image 2026-03-26 at 21.45.33.jpeg" // <--- Ganti dengan path ke file foto Anda
                 className="w-full h-full object-cover" // <--- Penting agar foto memenuhi kotak tanpa distorsi
    />
              </div>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-slate-100">I Gede Arya Sujana</h1>
              <p className="inline-block mt-2 px-4 py-1.5 text-slate-100 rounded-xl text-sm font-medium">
                COLLAGE STUDENT
              </p>
            </div>

            <div className="space-y-6 pt-er-t bo6 bordrder-white/20 text-white">
              <ContactItem label="Email" value="arya.sujana@gmail.com" />
              <ContactItem label="Phone" value="+62 822 4748 4376" />
              <ContactItem label="Location" value="Bali, Indonesia" />
              <ContactItem label="LinkedIn" value="linkedin.com/in/aryasujana" />
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 space-y-6">
          
          {/* Section: About */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-white">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-4">
              <span className="w-10 h-1 bg-blue-500 rounded-full"></span>
              PROFILE
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
Saya adalah mahasiswa yang berfokus pada pembuatan pengalaman pengguna yang luar biasa. Berpengalaman dalam membangun bisnis online menggunakan teknologi terbaru. Senang belajar hal baru dan berkolaborasi dalam tim.
            </p>
          </section>

          {/* Section: Skills */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-white">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-4">
              <span className="w-10 h-1 bg-blue-500 rounded-full"></span>
              KEAHLIAN
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {['HTML & CSS', 'Esport Player', 'Esport Management', 'Figma', 'Vaporista', 'UI/UX Designer'].map((skill) => (
                <div key={skill} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-200 transition-all">
                  {skill}
                </div>
              ))}
            </div>
          </section>

          {/* Section: Experience */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-white">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-4">
              <span className="w-10 h-1 bg-blue-500 rounded-full"></span>
              PENDIDIKAN
            </h2>
            <div className="space-y-8">
              <ExperienceItem 
                year="2024 - Present"
                title="S1 Teknik Informatika"  
                desc="Membangun berbagai antarmuka web responsif untuk UMKM di Bali."
              />
              <ExperienceItem 
                year="2021 - 2024"
                title="SMA"
                desc="SMA 4 DENPASAR"
              />
            </div>
          </section>

  {/* Section: Experience */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-white">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-4">
              <span className="w-10 h-1 bg-blue-500 rounded-full"></span>
              PENGALAMAN KERJA 
            </h2>
            <div className="space-y-8">
              <ExperienceItem 
                year="2024 - Present"
                title="Trader and Business"  
                desc="Studio Music dan Saham."
              />
              <ExperienceItem 
                year="2021 - 2023"
                title="E-commerce Owner"
                desc="Mengelola operasional dan pemasaran digital untuk toko online pribadi."
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* Komponen Pembantu agar kode bersih */

function ContactItem({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.15em] text-slate-100 font-bold mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-100 break-all">{value}</p>
    </div>
  );
}

function ExperienceItem({ year, title, desc }: { year: string, title: string, desc: string }) {
  return (
    <div className="relative pl-8 border-l-2 border-slate-100">
      <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-1 border-4 border-white shadow-sm"></div>
      <span className="text-sm font-bold text-blue-500 uppercase tracking-wide">{year}</span>
      <h3 className="text-lg font-bold text-slate-800 mt-1">{title}</h3>
      <p className="text-slate-500 mt-2 leading-relaxed">{desc}</p>
    </div>
  );
}

