import { Download, Mail, MapPin, Phone, Printer } from 'lucide-react'
import { cvData, profile } from '../../data/portfolioData'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

/**
 * CVModal — Pratinjau & Cetak CV.
 *
 * Area konten memiliki id="cv-print-root" supaya stylesheet print.css
 * dapat menyembunyikan seluruh aplikasi dan hanya menampilkan CV ini.
 * Hasil: PDF berlatar putih, rapi, dan ATS-friendly.
 */
export default function CVModal({ open, onClose }) {
  const handlePrint = () => {
    // Beri jeda agar browser sempat menghitung layout sebelum dialog cetak
    window.setTimeout(() => window.print(), 120)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Pratinjau CV"
      subtitle="Siap dicetak atau disimpan sebagai PDF — gunakan tombol Cetak di bawah."
      labelledById="cv-modal-title"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-haze">
            Format A4 · ATS-friendly · tersedia untuk dicetak
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="glass"
              size="sm"
              icon={Printer}
              onClick={handlePrint}
            >
              Cetak / Simpan PDF
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={Download}
              onClick={handlePrint}
              shimmer
            >
              Unduh PDF
            </Button>
          </div>
        </div>
      }
    >
      <div
        id="cv-print-root"
        className="rounded-2xl border border-[rgba(193,232,255,0.12)] bg-white/[0.02] p-6 text-body sm:p-8"
      >
        {/* Header CV */}
        <header className="print-section border-b border-[rgba(193,232,255,0.14)] pb-6">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{profile.name}</h1>
          <p className="mt-1.5 text-sm font-semibold text-cyan-light">
            {profile.roles[0]}
          </p>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11.5px] text-haze">
            <li className="flex items-center gap-1.5">
              <MapPin size={13} className="text-cyan" aria-hidden="true" />
              {profile.location}
            </li>
            {profile.email && (
              <li className="flex items-center gap-1.5">
                <Mail size={13} className="text-cyan" aria-hidden="true" />
                {profile.email}
              </li>
            )}
            {profile.phone && (
              <li className="flex items-center gap-1.5">
                <Phone size={13} className="text-cyan" aria-hidden="true" />
                {profile.phone}
              </li>
            )}
          </ul>
        </header>

        {/* Profil singkat */}
        <section className="print-section pt-6">
          <h2 className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-light uppercase">
            Profil Singkat
          </h2>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-body/90">
            {cvData.summary}
          </p>
        </section>

        {/* Keahlian */}
        <section className="print-section pt-6">
          <h2 className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-light uppercase">
            Keahlian
          </h2>
          <dl className="mt-3 space-y-2">
            {cvData.skills.map((s) => (
              <div key={s.group} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="shrink-0 font-semibold text-ink sm:w-32">
                  {s.group}
                </dt>
                <dd className="text-[13px] leading-relaxed text-body/85">
                  {s.items}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Pengalaman */}
        <section className="print-section pt-6">
          <h2 className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-light uppercase">
            Pengalaman Kerja
          </h2>
          <div className="mt-4 space-y-5">
            {cvData.experience.map((exp) => (
              <article key={exp.title + exp.period} className="print-item">
                <h3 className="text-[14.5px] font-bold text-ink">{exp.title}</h3>
                <p className="text-[12.5px] text-cyan-light">{exp.org}</p>
                <p className="mt-0.5 font-mono text-[11px] text-haze">
                  {exp.period}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {exp.points.map((pt) => (
                    <li
                      key={pt}
                      className="relative pl-4 text-[13px] leading-relaxed text-body/90"
                    >
                      <span
                        className="absolute top-[7px] left-0 h-1.5 w-1.5 rounded-full bg-amber"
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Pendidikan */}
        <section className="print-section pt-6">
          <h2 className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-light uppercase">
            Pendidikan
          </h2>
          <div className="mt-4 space-y-5">
            {cvData.education.map((ed) => (
              <article key={ed.title + ed.period} className="print-item">
                <h3 className="text-[14.5px] font-bold text-ink">{ed.title}</h3>
                <p className="text-[12.5px] text-cyan-light">{ed.org}</p>
                <p className="mt-0.5 font-mono text-[11px] text-haze">
                  {ed.period}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {ed.points.map((pt) => (
                    <li
                      key={pt}
                      className="relative pl-4 text-[13px] leading-relaxed text-body/90"
                    >
                      <span
                        className="absolute top-[7px] left-0 h-1.5 w-1.5 rounded-full bg-violet"
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Bahasa & referensi */}
        <section className="print-section pt-6">
          <h2 className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-light uppercase">
            Bahasa & Portofolio
          </h2>
          <ul className="mt-3 space-y-1.5">
            <li className="text-[13px] leading-relaxed text-body/90">
              Bahasa Indonesia — Native · Bahasa Inggris — Working Professional
            </li>
            <li className="text-[13px] leading-relaxed text-body/90">
              Portofolio:{' '}
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                className="text-cyan-light underline underline-offset-2"
              >
                {profile.socials.github.replace('https://', '')}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </Modal>
  )
}
