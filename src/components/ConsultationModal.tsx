import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Phone, Building, MessageCircle, Mail, Info } from 'lucide-react';
import { COMPANY, whatsappLink } from '../config';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  'Preventive Maintenance',
  'Corrective Maintenance',
  'Overhaul Compressor',
  'Troubleshooting',
  'Installation',
  'Commissioning',
  'Valve Repair',
  'Sparepart Repair',
  'Sparepart Supply',
  'Emergency Service',
  'On-Site Inspection',
  'Technical Consultation',
];

const COMPRESSOR_OPTIONS = [
  'Rotary Screw Compressor',
  'High Pressure Compressor',
  'Low Pressure Compressor',
  'Piston / Reciprocating Compressor',
  'Oil-Free Compressor',
  'Lainnya / Lebih dari satu unit',
];

export default function ConsultationModal({
  isOpen,
  onClose,
  preselectedService,
}: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    compressorType: COMPRESSOR_OPTIONS[0],
    service: SERVICE_OPTIONS[0],
    brand: '',
    description: '',
  });

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      'Halo tim SGT, saya ingin menjadwalkan konsultasi/survey.',
      '',
      `Nama: ${formData.name}`,
      `Perusahaan: ${formData.company}`,
      `No. Telepon: ${formData.phone}`,
      `Jenis compressor: ${formData.compressorType}`,
      formData.brand ? `Merek: ${formData.brand}` : '',
      `Kebutuhan layanan: ${formData.service}`,
      '',
      `Keterangan: ${formData.description}`,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative bg-surface border border-line w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="px-7 py-5 border-b border-line-soft flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-display text-lg font-extrabold text-on-background tracking-tight">
                  Jadwalkan Konsultasi
                </h3>
                <p className="font-sans text-xs text-steel mt-0.5">
                  Gratis untuk area Jabodetabek, sesuai kebijakan perusahaan.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-steel hover:text-on-background hover:bg-on-background/5 rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-7 overflow-y-auto">
              <div className="flex gap-3 items-start bg-navy/40 border border-line rounded-xl p-4 mb-6">
                <Info className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <p className="font-sans text-[13px] text-steel-light leading-relaxed">
                  Isi data singkat di bawah — pesan akan otomatis tersusun dan terkirim
                  melalui <span className="text-on-background font-semibold">WhatsApp</span> ke
                  tim kami, sehingga Anda langsung terhubung tanpa menunggu.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-steel mb-2">
                      Nama Anda
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="cth. Andi Wijaya"
                        className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background placeholder:text-steel/50 pl-10 pr-4 py-3 rounded-lg outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-steel mb-2">
                      Nama Perusahaan
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="cth. PT Maju Bersama"
                        className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background placeholder:text-steel/50 pl-10 pr-4 py-3 rounded-lg outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-steel mb-2">
                    No. Telepon / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="cth. 0812-3456-7890"
                      className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background placeholder:text-steel/50 pl-10 pr-4 py-3 rounded-lg outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-steel mb-2">
                      Jenis Compressor
                    </label>
                    <select
                      name="compressorType"
                      value={formData.compressorType}
                      onChange={handleChange}
                      className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background px-4 py-3 rounded-lg outline-none transition-colors cursor-pointer"
                    >
                      {COMPRESSOR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-steel mb-2">
                      Merek (opsional)
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="cth. Atlas Copco, Kaeser"
                      className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background placeholder:text-steel/50 px-4 py-3 rounded-lg outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-steel mb-2">
                    Kebutuhan Layanan
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background px-4 py-3 rounded-lg outline-none transition-colors cursor-pointer"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-steel mb-2">
                    Ceritakan Kondisi / Kebutuhan Anda
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    required
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="cth. Mesin sering overheat di atas 100°C, tekanan turun dari 7 bar ke 4 bar, atau butuh penawaran overhaul."
                    className="w-full bg-background border border-line hover:border-steel/50 focus:border-electric-blue text-sm text-on-background placeholder:text-steel/50 px-4 py-3 rounded-lg outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-display text-sm font-bold rounded-lg transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Kirim via WhatsApp
                </button>

                <p className="text-center font-sans text-xs text-steel">
                  Lebih suka email? Hubungi kami di{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-electric-blue hover:underline inline-flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {COMPANY.email}
                  </a>
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
