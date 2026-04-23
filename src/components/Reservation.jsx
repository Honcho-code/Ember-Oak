import { useState } from 'react';
import { Calendar, Clock, Users, User, Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/useToast';

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '6:00 PM',  '6:30 PM',  '7:00 PM', '7:30 PM', '8:00 PM',
  '8:30 PM',  '9:00 PM',  '9:30 PM',
];

const guestOptions = ['1', '2', '3', '4', '5', '6', '7 – 10', '10 – 15', '15+'];

const occasions = ['None', 'Birthday', 'Anniversary', 'Business Dinner', 'Proposal', 'Other'];

const defaultForm = {
  name: '', email: '', phone: '',
  date: '', time: '', guests: '',
  occasion: '', notes: '',
};

export default function Reservation() {
  const [form, setForm]         = useState(defaultForm);
  const [errors, setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const { addToast } = useToast();

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Please enter your name.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
                            e.email = 'Please enter a valid email.';
    if (!form.phone.trim()) e.phone = 'Please enter a phone number.';
    if (!form.date)         e.date  = 'Please select a date.';
    if (!form.time)         e.time  = 'Please select a time.';
    if (!form.guests)       e.guests = 'Please select number of guests.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
    addToast({
      type: 'success',
      title: 'Reservation Confirmed!',
      message: `We look forward to welcoming you on ${form.date} at ${form.time}.`,
      duration: 6000,
    });
  };

  const reset = () => { setForm(defaultForm); setSubmitted(false); setErrors({}); };

  // today's date string for min attr
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-ink-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* ── Left info panel (2 cols) ── */}
          <div className="lg:col-span-2">
            <p className="section-tag reveal mb-4">Reservations</p>
            <span className="gold-line reveal delay-100 mb-6 block" />
            <h2 className="section-heading text-5xl sm:text-6xl reveal delay-200 mb-5">
              Book Your <br />
              <em className="text-gold not-italic">Table</em>
            </h2>
            <p className="text-cream-dim font-sans font-light leading-relaxed reveal delay-300 mb-10">
              Reserve your seat at one of Lagos' most sought-after dining tables. Walk-ins welcome,
              but we recommend booking at least 48 hours in advance for weekends.
            </p>

            {/* Info blocks */}
            <div className="space-y-5">
              {[
                {
                  icon: <Clock size={16} className="text-gold" />,
                  label: 'Opening Hours',
                  lines: ['Mon – Thu: 12pm – 10pm', 'Fri – Sat: 12pm – 11pm', 'Sunday Brunch: 11am – 3pm'],
                },
                {
                  icon: <Phone size={16} className="text-gold" />,
                  label: 'Phone Reservation',
                  lines: ['+234 123 456 7890', '+234 987 654 3210'],
                },
                {
                  icon: <Mail size={16} className="text-gold" />,
                  label: 'Email Us',
                  lines: ['reservations@emberandoak.com'],
                },
                {
                  icon: <MessageSquare size={16} className="text-gold" />,
                  label: 'Address',
                  lines: ['14 Kofo Abayomi Street', 'Victoria Island, Lagos'],
                },
              ].map(({ icon, label, lines }, i) => (
                <div key={label} className={`flex gap-4 reveal delay-${(i + 1) * 100}`}>
                  <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <p className="text-cream text-sm font-sans font-medium mb-1">{label}</p>
                    {lines.map((l) => (
                      <p key={l} className="text-cream-dim text-sm font-sans">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right form panel (3 cols) ── */}
          <div className="lg:col-span-3 reveal reveal-right delay-200">
            <div className="bg-ink-card border border-ink-border rounded-3xl p-8 sm:p-10">

              {submitted ? (
                /* ── Success state ── */
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-900/40 border border-emerald-600/30 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="font-display text-3xl text-cream font-light mb-3">
                    You're Confirmed!
                  </h3>
                  <p className="text-cream-dim font-sans text-sm leading-relaxed mb-2">
                    Thank you, <span className="text-cream font-medium">{form.name}</span>.
                  </p>
                  <p className="text-cream-dim font-sans text-sm mb-8">
                    A confirmation has been sent to <span className="text-cream">{form.email}</span>.
                    <br />Your table for <strong className="text-cream">{form.guests} guest{form.guests !== '1' ? 's' : ''}</strong> is reserved for{' '}
                    <strong className="text-cream">{form.date}</strong> at{' '}
                    <strong className="text-cream">{form.time}</strong>.
                  </p>
                  <button onClick={reset} className="btn-outline text-sm">
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-2xl text-cream font-light mb-7">
                    Reservation Details
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {/* Name */}
                    <FormField label="Full Name" error={errors.name} icon={<User size={15}/>}>
                      <input
                        type="text" placeholder="Your full name"
                        value={form.name} onChange={(e) => set('name', e.target.value)}
                        className={`form-input ${errors.name ? 'border-red-500/60' : ''}`}
                      />
                    </FormField>

                    {/* Email */}
                    <FormField label="Email Address" error={errors.email} icon={<Mail size={15}/>}>
                      <input
                        type="email" placeholder="your@email.com"
                        value={form.email} onChange={(e) => set('email', e.target.value)}
                        className={`form-input ${errors.email ? 'border-red-500/60' : ''}`}
                      />
                    </FormField>

                    {/* Phone */}
                    <FormField label="Phone Number" error={errors.phone} icon={<Phone size={15}/>}>
                      <input
                        type="tel" placeholder="+234 xxx xxx xxxx"
                        value={form.phone} onChange={(e) => set('phone', e.target.value)}
                        className={`form-input ${errors.phone ? 'border-red-500/60' : ''}`}
                      />
                    </FormField>

                    {/* Guests */}
                    <FormField label="Number of Guests" error={errors.guests} icon={<Users size={15}/>}>
                      <select
                        value={form.guests} onChange={(e) => set('guests', e.target.value)}
                        className={`form-input ${errors.guests ? 'border-red-500/60' : ''}`}
                      >
                        <option value="">Select guests</option>
                        {guestOptions.map((g) => <option key={g} value={g}>{g} {parseInt(g) > 1 ? 'guests' : 'guest'}</option>)}
                      </select>
                    </FormField>

                    {/* Date */}
                    <FormField label="Preferred Date" error={errors.date} icon={<Calendar size={15}/>}>
                      <input
                        type="date" min={today}
                        value={form.date} onChange={(e) => set('date', e.target.value)}
                        className={`form-input ${errors.date ? 'border-red-500/60' : ''}`}
                      />
                    </FormField>

                    {/* Time */}
                    <FormField label="Preferred Time" error={errors.time} icon={<Clock size={15}/>}>
                      <select
                        value={form.time} onChange={(e) => set('time', e.target.value)}
                        className={`form-input ${errors.time ? 'border-red-500/60' : ''}`}
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </FormField>
                  </div>

                  {/* Occasion */}
                  <div className="mb-4">
                    <label className="text-cream-dim text-xs font-sans font-medium tracking-wide uppercase mb-2 block">
                      Special Occasion
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {occasions.map((occ) => (
                        <button
                          key={occ} type="button"
                          onClick={() => set('occasion', occ)}
                          className={`text-xs px-3.5 py-1.5 rounded-full border font-sans transition-all duration-200
                            ${form.occasion === occ
                              ? 'bg-gold text-ink border-gold'
                              : 'border-ink-border text-cream-dim hover:border-gold/50 hover:text-cream'
                            }`}
                        >
                          {occ}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="mb-7">
                    <label className="text-cream-dim text-xs font-sans font-medium tracking-wide uppercase mb-2 block">
                      Special Requests / Dietary Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Allergies, accessibility needs, celebration details..."
                      value={form.notes} onChange={(e) => set('notes', e.target.value)}
                      className="form-input resize-none"
                    />
                  </div>

                  <button
                    type="submit" disabled={submitting}
                    className="btn-primary w-full justify-center text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                        </svg>
                        Confirming Reservation...
                      </>
                    ) : (
                      'Confirm Reservation'
                    )}
                  </button>

                  <p className="text-center text-cream-dim text-xs font-sans mt-4">
                    We'll confirm your booking within 2 hours via email and phone.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function FormField({ label, error, icon, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-cream-dim text-xs font-sans font-medium tracking-wide uppercase mb-2">
        <span className="opacity-60">{icon}</span>
        {label}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs font-sans mt-1">{error}</p>}
    </div>
  );
}
