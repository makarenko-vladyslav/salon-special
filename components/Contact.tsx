"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { t } = useLocale();
  const contact = t('contact') as any;
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div>
            <SectionHeading 
              badge={contact.badge}
              title={contact.title}
            />
            
            <div className="space-y-8 mt-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-accent flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Адреса</h4>
                  <p className="text-text-muted">{contact.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-accent flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Телефон</h4>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-text-muted hover:text-accent transition-colors">{contact.phone}</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-accent flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">{contact.hours.title}</h4>
                  <p className="text-text-muted">{contact.hours.days}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >
            {formStatus === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Заявку прийнято!</h3>
                <p className="text-text-muted">{contact.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">{contact.form.name}</label>
                  <input required type="text" className="w-full px-5 py-4 rounded-xl bg-bg-light border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">{contact.form.phone}</label>
                  <input required type="tel" className="w-full px-5 py-4 rounded-xl bg-bg-light border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">{contact.form.service}</label>
                  <select className="w-full px-5 py-4 rounded-xl bg-bg-light border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors appearance-none">
                    <option>Складне фарбування</option>
                    <option>Манікюр / Педикюр</option>
                    <option>Послуга в 4 руки</option>
                    <option>Стрижка / Укладка</option>
                    <option>Інше</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">{contact.form.date}</label>
                  <input type="date" className="w-full px-5 py-4 rounded-xl bg-bg-light border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors" />
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-light transition-colors disabled:opacity-70"
                >
                  {formStatus === 'submitting' ? 'Відправка...' : contact.form.submit}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
