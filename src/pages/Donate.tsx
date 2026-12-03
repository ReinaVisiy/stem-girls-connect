import React from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';
import { useSiteImage } from '../hooks/useSiteImage';
import { GraduationCap, Heart, Megaphone, Lightbulb } from 'lucide-react';

const FAPSHI_DONATE_URL = 'https://donate.fapshi.com/13722678';

const SUPPORTS = [
  { title: 'Education and Training', desc: 'Learning opportunities, workshops and skills development.', icon: GraduationCap },
  { title: 'Mentorship', desc: 'Guidance and professional development for girls and young women in STEM.', icon: Heart },
  { title: 'Community Outreach', desc: 'Activities that promote STEM awareness and participation.', icon: Megaphone },
  { title: 'STEM Initiatives', desc: 'Projects and programs addressing barriers to participation in STEM.', icon: Lightbulb },
];

const Donate: React.FC = () => {
  const heroPhoto = useSiteImage(
    'donate_hero',
    '/Little STEM Girls.jpg',
    'STEM Girls Connect students in class holding STEM signs'
  );

  return (
    <div className="pb-24">
      <Seo
        title="Donate | STEM Girls Connect"
        description="Support STEM Girls Connect's mission to empower girls and young women in STEM with a donation."
        path="/donate"
      />
      <section id="donate-hero" className="relative overflow-hidden min-h-[520px] flex items-center">
        {/* Background photograph, cropped to keep the focus on the girls rather than the chalkboard above them */}
        <img
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          className="absolute inset-0 w-full h-full object-cover object-[50%_80%]"
        />
        {/* Brand-colored overlay: deep purple wash + dark gradient for text contrast, in both light and dark mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-brandPink/85 via-brandPink/75 to-slate-900/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        <div className="relative z-10 container mx-auto px-6 py-20">
          <ScrollReveal>
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-brandGreen mb-4 uppercase tracking-tighter drop-shadow-lg">
                Support Us
              </h1>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-6 uppercase tracking-tight italic drop-shadow-lg">
                Help a Girl Go Further in STEM
              </h2>
              <p className="text-white/90 text-lg leading-relaxed font-semibold max-w-xl">
                Your support helps STEM Girls Connect provide training, mentorship, outreach, and access to opportunities for girls and young women building their futures in STEM. Your donation helps fund our training workshops, mentorship programs, and outreach to schools. We're committed to transparency in how these funds are used: see our <Link to="/impact" className="text-white font-extrabold underline underline-offset-2">Reports &amp; Records</Link> for details.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="donate" className="container mx-auto px-6 pt-24 pb-24">
        <ScrollReveal className="max-w-xl mx-auto bg-white dark:bg-slate-800 p-12 rounded-[50px] shadow-2xl border-2 border-brandPink/10 flex flex-col items-center text-center hover:border-brandPink transition-all duration-300">
          <h3 className="text-2xl font-extrabold text-brandGreen mb-6 uppercase tracking-tight">Donate via Mobile Money or Orange Money</h3>
          <p className="text-brandSlate text-sm font-bold mb-10 leading-relaxed">
            Your donation is processed securely through Fapshi. Pay by MTN Mobile Money or Orange Money.
          </p>

          <a
            href={FAPSHI_DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-brandPink text-white py-5 rounded-2xl font-extrabold shadow-xl shadow-brandPink/30 hover:scale-[1.03] transition-all text-center uppercase tracking-widest text-sm mb-10"
          >
            Donate Now
          </a>

          <div className="p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border border-gray-100 dark:border-slate-700">
            <QRCodeSVG value={FAPSHI_DONATE_URL} size={180} fgColor="#82246d" title="QR code linking to the STEM Girls Connect donation page" />
          </div>
          <p className="text-brandSlate text-xs font-bold mt-4 uppercase tracking-widest">Or scan to donate from your phone.</p>
        </ScrollReveal>
      </section>

      <section id="donation-supports" className="container mx-auto px-6 pb-16">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">What Your Donation Supports</h2>
          <div className="h-1.5 w-24 bg-brandPink mx-auto mt-4 rounded-full"></div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SUPPORTS.map(({ title, desc, icon: Icon }, i) => (
            <ScrollReveal key={title} delay={i * 80} className="bg-[#486e7c]/5 dark:bg-white/5 p-8 rounded-[40px] border border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all">
              <div className="mb-5 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm w-fit"><Icon color="#82246d" size={32} /></div>
              <h3 className="text-xl font-extrabold text-brandGreen mb-3 uppercase tracking-tight">{title}</h3>
              <p className="text-brandSlate font-bold leading-relaxed">{desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section id="sponsor" className="container mx-auto px-6">
        <ScrollReveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-brandGreen uppercase tracking-tight mb-4">Interested in Sponsoring Our Work?</h2>
          <p className="text-brandSlate font-bold leading-relaxed mb-8">
            If your organization is interested in supporting a specific program, sponsoring an initiative or establishing a long-term partnership with STEM Girls Connect, we would be pleased to hear from you.
          </p>
          <Link
            to="/join#partnerships"
            className="inline-flex items-center justify-center bg-brandPink text-white px-8 py-4 rounded-2xl font-extrabold hover:scale-105 transition-all shadow-lg shadow-brandPink/20 uppercase tracking-widest text-sm"
          >
            Explore Partnership Opportunities
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Donate;