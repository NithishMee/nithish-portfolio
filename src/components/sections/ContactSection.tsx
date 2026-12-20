import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { personalInfo } from '../../data/personal';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaArrowRight
} from 'react-icons/fa';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const whatsappNumber = `91${personalInfo.phone.replace(/\D/g, '')}`;

  const buildGmailHref = (useForm = true) => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject =
      useForm && formData.subject.trim()
        ? formData.subject.trim()
        : 'Connecting via Your Portfolio';
    const message = formData.message.trim();

    let bodyText =
      'Hi Nithish,\n\nI visited your portfolio and would like to connect with you.';

    if (useForm && (name || message)) {
      const greeting = name ? `Hi I am ${name},` : 'Hi Nithish,';
      bodyText = message ? `${greeting}\n\n${message}` : greeting;
    }

    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: personalInfo.email,
      su: subject,
      body: bodyText
    });

    if (useForm && email) {
      params.set('authuser', email);
    }

    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const buildWhatsAppHref = (useForm = true) => {
    const name = formData.name.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    let text =
      'Hi Nithish, I visited your portfolio and would like to connect with you.';

    if (useForm && (name || subject || message)) {
      const openingParts: string[] = [];
      openingParts.push(name ? `Hi I am ${name}.` : 'Hi Nithish,');
      if (subject) openingParts.push(`Regarding: ${subject}.`);

      text = message
        ? `${openingParts.join(' ')}\n\n${message}`
        : openingParts.join(' ');
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleGmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildGmailHref(true), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Get In Touch"
          subtitle="Interested in working together or discussing software engineering roles? Reach out via Gmail or WhatsApp!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col">
            <GlassCard
              hoverEffect={false}
              className="p-8 h-full flex flex-col justify-between gap-6 border-slate-200 dark:border-slate-800 shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-7 rounded-full bg-gradient-to-b from-sky-500 to-purple-600" />
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Let's Connect
                  </h3>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  I am actively seeking software engineering internships, entry-level developer positions, and collaborative tech projects.
                </p>
              </div>

              <div className="space-y-3.5">
                <a
                  href={buildGmailHref(false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-sky-500 hover:bg-sky-500/5 transition-all group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-3 rounded-xl bg-sky-500/10 text-sky-500 shrink-0 group-hover:scale-110 transition-transform">
                      <FaEnvelope className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-600 dark:text-slate-400">
                        Gmail
                      </span>
                      <span className="block text-sm font-extrabold text-slate-900 dark:text-white truncate">
                        {personalInfo.email}
                      </span>
                    </div>
                  </div>
                  <FaArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all shrink-0" />
                </a>

                <a
                  href={buildWhatsAppHref(false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 hover:bg-emerald-500/5 transition-all group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-600 dark:text-slate-400">
                        WhatsApp
                      </span>
                      <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
                        +91 {personalInfo.phone}
                      </span>
                    </div>
                  </div>
                  <FaArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all shrink-0" />
                </a>

                <a
                  href={`tel:+91${personalInfo.phone}`}
                  className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-purple-500 hover:bg-purple-500/5 transition-all group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 shrink-0 group-hover:scale-110 transition-transform">
                      <FaPhone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-600 dark:text-slate-400">
                        Phone
                      </span>
                      <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
                        +91 {personalInfo.phone}
                      </span>
                    </div>
                  </div>
                  <FaArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all shrink-0" />
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500 shrink-0">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-600 dark:text-slate-400">
                      Location
                    </span>
                    <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Direct Message Form */}
          <div className="lg:col-span-7 flex flex-col">
            <GlassCard
              hoverEffect={false}
              className="p-8 h-full flex flex-col justify-between border-slate-200 dark:border-slate-800 shadow-xl"
            >
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Send a Message
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                  Fill out the details below and choose Gmail or WhatsApp to continue with your message pre-filled.
                </p>
              </div>

              <form onSubmit={handleGmailSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent font-medium text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Email <span className="normal-case font-medium text-slate-500 dark:text-slate-400">(for Gmail)</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@gmail.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent font-medium text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Project Inquiry / Job Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent font-medium text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent font-medium text-sm resize-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={buildGmailHref(true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 text-white font-extrabold text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                  >
                    <FaEnvelope className="w-4 h-4" /> Send via Gmail
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={buildWhatsAppHref(true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                  >
                    <FaWhatsapp className="w-5 h-5" /> Send via WhatsApp
                  </motion.a>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
