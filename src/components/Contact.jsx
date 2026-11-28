import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import WheelMark from './WheelMark.jsx';
import { MagneticButton, Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { sendEnquiry } from '../lib/enquiry.js';

const PROGRAMMES = [
  'Life Skill Training',
  'English Communication Training',
  'Corporate Life Skills',
  'Outbound and Adventure Training',
  'Career Counselling',
  'Employability and Placement Training',
  'HR and Recruitment Assignment',
  'Faculty Development Training',
];

// Approved profile URLs have not been supplied. Replace these named placeholders
// with the real ND-NOBLE destinations before publishing.
const SOCIAL_URL_PLACEHOLDER = '#';

const SOCIAL_URLS = {
  linkedin: 'https://www.linkedin.com/in/nelson-dcruz-3857772b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram: 'https://www.instagram.com/nd_noble?cnvx=MmdlN2FqZXRsbDk4',
  facebook: SOCIAL_URL_PLACEHOLDER,
  youtube: 'https://youtube.com/@nd-noble5?si=2dNvQn5CBwSgSt5F',
};

const socials = [
  { label: 'LinkedIn', href: SOCIAL_URLS.linkedin, Icon: FaLinkedinIn },
  { label: 'Instagram', href: SOCIAL_URLS.instagram, Icon: FaInstagram },
  { label: 'Facebook', href: SOCIAL_URLS.facebook, Icon: FaFacebookF },
  { label: 'YouTube', href: SOCIAL_URLS.youtube, Icon: FaYoutube },
];

const details = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mail.nelsondcruz@gmail.com',
    note: 'CONTACT EMAIL',
    href: 'mailto:mail.nelsondcruz@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 97511 33577',
    note: 'CONTACT NUMBER',
    href: 'tel:+919751133577',
  },
  { icon: MapPin, label: 'Location', value: 'Coimbatore, Tamil Nadu, India', note: 'OUR LOCATION' },
];

export default function Contact() {
  const formRef = useRef(null);
  const submittingRef = useRef(false);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [interest, setInterest] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setStatus('sending');
    setFeedback('');

    const form = formRef.current;
    const data = new FormData(form);
    const values = {
      name: data.get('name') ?? '',
      email: data.get('email') ?? '',
      organization: data.get('organization') ?? '',
      interest,
      message: data.get('message') ?? '',
    };

    try {
      await sendEnquiry(values);
      setStatus('success');
      setFeedback('YOUR ENQUIRY HAS BEEN SENT SUCCESSFULLY.');
      form.reset();
      setInterest('');
    } catch (error) {
      setStatus('error');
      setFeedback(error?.message || 'Something went wrong. Please try again.');
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-navy-deep py-24 text-ivory sm:py-32 lg:py-40">
      <div className="bg-noise pointer-events-none opacity-[0.045] mix-blend-overlay absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-10 text-champagne/[0.05] sm:-right-40">
        <WheelMark className="h-[22rem] w-[22rem] sm:h-[32rem] sm:w-[32rem] lg:h-[44rem] lg:w-[44rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="09" label="Contact & Enquiries" tone="gold" />

        <RevealText
          lines={["Let's Build", 'Excellence Together.']}
          className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-12 max-w-5xl text-[clamp(2.9rem,6.8vw,7.2rem)]"
          stagger={0.04}
        />

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
          <div>
            <Reveal as="p" className="max-w-md text-base font-light leading-[1.85] text-ivory/65 sm:text-lg" delay={0.05}>
              Let&apos;s build excellence together. Share your goals with us, and we&apos;ll help you find the right
              direction for growth, learning and transformation.
            </Reveal>

            <div className="mt-12 space-y-8">
              {details.map(({ icon: Icon, label, value, note, href }, i) => (
                <Reveal key={label} className="flex items-start gap-5" delay={0.08 + i * 0.08} y={18}>
                  <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/35 text-champagne">
                    <Icon size={17} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/55 sm:text-xs">{label}</p>
                    <p className={`mt-2 break-words text-[1.35rem] leading-[1.25] tracking-[0.01em] text-ivory/90 sm:text-[1.7rem] ${label === 'Phone' ? 'font-poppins font-extrabold' : 'font-display font-light'}`}>
                      {href ? (
                        <a href={href} className="transition-colors duration-500 hover:text-champagne">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </p>
                    <p className="mt-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-champagne/70 sm:text-xs">
                      {note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 border-t border-white/12 pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-ivory/50">Follow ND—NOBLE</p>
              <ul className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label === 'Facebook' ? `${label} — placeholder link` : label}
                      title={label === 'Facebook' ? `${label} (placeholder link)` : label}
                      className="group inline-flex h-10 w-10 items-center justify-center border border-white/12 text-ivory/55 transition-[color,border-color,background-color,transform] duration-500 ease-editorial hover:-translate-y-0.5 hover:border-champagne/45 hover:bg-champagne/10 hover:text-champagne focus-visible:border-champagne/60 focus-visible:text-champagne sm:h-11 sm:w-11"
                    >
                      <Icon
                        size={16}
                        className="transition-transform duration-500 ease-editorial group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative border border-white/12 bg-navy/60 p-6 backdrop-blur-sm sm:p-10 lg:p-12">
            <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne">Enquiry Form</p>
                <h2 className="mt-3 font-display text-3xl italic">Start a conversation</h2>
              </div>
              <WheelMark className="hidden h-12 w-12 shrink-0 text-champagne/50 sm:block" />
            </div>

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/55">
                  Full Name
                </label>
                <input id="name" name="name" type="text" required placeholder="Your name" className="w-full border-0 border-b border-white/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/40 focus:border-champagne mt-2 sm:text-[1rem]" />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/55">
                  Email Address
                </label>
                <input id="email" name="email" type="email" required placeholder="you@organization.com" className="w-full border-0 border-b border-white/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/40 focus:border-champagne mt-2 sm:text-[1rem]" />
              </div>
              <div>
                <label htmlFor="organization" className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/55">
                  Organization
                </label>
                <input id="organization" name="organization" type="text" placeholder="Optional" className="w-full border-0 border-b border-white/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/40 focus:border-champagne mt-2 sm:text-[1rem]" />
              </div>
              <div>
                <label htmlFor="interest" className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/55">
                  Area of Interest
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  required
                  className="w-full border-0 border-b border-white/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/40 focus:border-champagne mt-2 sm:text-[1rem] [&>option]:bg-navy [&>option]:text-ivory"
                >
                  <option value="" disabled>
                    Select a programme
                  </option>
                  {PROGRAMMES.map((programme) => (
                    <option key={programme} value={programme}>
                      {programme}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/55">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us briefly what you have in mind"
                  className="w-full border-0 border-b border-white/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors duration-300 placeholder:text-ivory/40 focus:border-champagne mt-2 sm:text-[1rem] resize-none"
                />
              </div>

              <div className="flex flex-col items-start gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/45 sm:text-xs">
                  Your details are delivered straight to our inbox
                </p>
                <MagneticButton type="submit" variant="gold" disabled={status === 'sending'}>
                  {status === 'sending' ? 'SENDING...' : 'Send Enquiry'}
                  <Send size={15} strokeWidth={1.5} aria-hidden="true" />
                </MagneticButton>
              </div>
            </form>

            <AnimatePresence>
              {(status === 'success' || status === 'error') && (
                <motion.div
                  key={status}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`mt-8 flex items-start gap-4 border p-5 ${
                    status === 'error'
                      ? 'border-red-300/40 bg-red-300/10'
                      : 'border-champagne/40 bg-champagne/10'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center ${
                      status === 'error' ? 'bg-red-300/20 text-red-200' : 'bg-champagne text-navy'
                    }`}
                  >
                    {status === 'error' ? (
                      <AlertCircle size={15} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className="font-display text-xl italic">{feedback}</p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-ivory/65 sm:text-base">
                      {status === 'error'
                        ? 'Your details have not been lost. Please review them and try again.'
                        : 'Thank you for reaching out. We will get back to you shortly.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFeedback('');
                      }}
                      className="relative inline-flex items-center gap-2 pb-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-editorial hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs mt-4 text-champagne"
                    >
                      {status === 'error' ? 'Dismiss' : 'Send another enquiry'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
