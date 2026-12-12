import React from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';
import { useSiteImage } from '../hooks/useSiteImage';
import { GraduationCap, Heart, Megaphone, Lightbulb, HandHeart, Handshake, Share2, ChevronDown } from 'lucide-react';

const FAPSHI_DONATE_URL = 'https://donate.fapshi.com/13722678';

const SUPPORTS = [
  { title: 'Education and training', desc: 'Workshops, learning opportunities and skills development for girls and young women.', icon: GraduationCap },
  { title: 'Mentorship programs', desc: 'Guidance and professional development from mentors in STEM.', icon: Heart },
  { title: 'Community outreach', desc: 'Visits to schools and activities that promote STEM awareness and participation.', icon: Megaphone },
  { title: 'STEM initiatives', desc: 'Projects and programs that address barriers to participation in STEM.', icon: Lightbulb },
];

const STEPS = [
  { title: 'Tap Donate Now', desc: 'You are taken to our secure Fapshi donation page.' },
  { title: 'Choose your amount', desc: 'Give what you can. You decide the amount.' },
  { title: 'Pay with Mobile Money', desc: 'Pay with MTN Mobile Money or Orange Money.' },
];

const OTHER_WAYS = [
  { title: 'Volunteer', desc: 'Share your time and skills.', to: '/join#volunteer', icon: HandHeart },
  { title: 'Partner or sponsor', desc: 'Support a program or initiative.', to: '/join#partnerships', icon: Handshake },
  { title: 'Spread the word', desc: 'Follow our updates and share our work.', to: '/blog', icon: Share2 },
];

const FAQ = [
  { q: 'How much can I give?', a: 'Any amount you choose. Every contribution helps.' },
  { q: 'Can I give another way, or support a specific program?', a: 'Yes. Write to us at info@stemgirlsconnect.org and we will be glad to talk it through.' },
  { q: 'How can I see how funds are used?', a: 'Our Reports & Records page shares details about our work and activities.' },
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

      <section id="why" className="container mx-auto px-6 pt-16 pb-10">
        <ScrollReveal className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">Why your support matters</h2>
          <div className="h-1.5 w-24 bg-brandPink mt-4 mb-6 rounded-full"></div>
          <p className="text-brandSlate text-lg font-bold leading-relaxed">
            STEM Girls Connect is a nonprofit association in Cameroon helping girls and young women explore STEM, build practical skills, access opportunities, and grow through mentorship and community.
          </p>
          <p className="text-brandSlate text-lg font-bold leading-relaxed mt-4">
            Your donation helps us reach more girls and young women with training, mentorship and opportunities that can shape their futures.
          </p>
        </ScrollReveal>
      </section>

      <section id="donation-supports" className="container mx-auto px-6 pb-10">
        <ScrollReveal className="max-w-3xl mx-auto">
          <h3 className="mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Where your support goes</h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {SUPPORTS.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="bg-[#486e7c]/5 dark:bg-white/5 rounded-[32px] border border-gray-100 dark:border-slate-700 p-6 flex items-start gap-4">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex-shrink-0"><Icon color="#82246d" size={24} /></div>
                <div>
                  <h4 className="text-lg font-extrabold text-brandGreen leading-snug mb-1">{title}</h4>
                  <p className="text-brandSlate text-base font-bold leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section id="donate" className="container mx-auto px-6 pt-6 pb-14">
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

          <p className="mb-8 w-full text-sm font-bold leading-relaxed text-brandSlate">
            For international donations, reach out to us at{' '}
            <a href="mailto:info@stemgirlsconnect.org" className="text-brandGreen underline underline-offset-2 [overflow-wrap:anywhere]">
              info@stemgirlsconnect.org
            </a>.
          </p>

          <div className="p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border border-gray-100 dark:border-slate-700">
            <QRCodeSVG value={FAPSHI_DONATE_URL} size={180} fgColor="#82246d" title="QR code linking to the STEM Girls Connect donation page" />
          </div>
          <p className="text-brandSlate text-xs font-bold mt-4 uppercase tracking-widest">Or scan to donate from your phone.</p>
        </ScrollReveal>
      </section>

      <section id="how-it-works" className="container mx-auto px-6 pb-12">
        <ScrollReveal className="max-w-3xl mx-auto">
          <h3 className="mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">How giving works</h3>
          <ol className="grid sm:grid-cols-3 gap-5">
            {STEPS.map((step, i) => (
              <li key={step.title} className="bg-[#486e7c]/5 dark:bg-white/5 rounded-[32px] border border-gray-100 dark:border-slate-700 p-6">
                <span className="text-brandPink font-extrabold text-sm uppercase tracking-widest">Step {i + 1}</span>
                <h4 className="text-lg font-extrabold text-brandGreen mt-1">{step.title}</h4>
                <p className="text-brandSlate text-base font-bold leading-relaxed mt-1">{step.desc}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </section>

      <section id="other-ways" className="bg-[#486e7c]/5 dark:bg-white/5 py-12">
        <div className="container mx-auto px-6">
          <ScrollReveal className="max-w-3xl mx-auto">
            <h3 className="mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Other ways to support</h3>
            <div className="grid sm:grid-cols-3 gap-5">
              {OTHER_WAYS.map(({ title, desc, to, icon: Icon }) => (
                <Link key={title} to={to} className="bg-white dark:bg-slate-800 rounded-[32px] border border-gray-100 dark:border-slate-700 p-6 flex items-start gap-4 hover:border-brandPink transition-all">
                  <Icon color="#82246d" size={24} className="flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-extrabold text-brandGreen leading-snug mb-1">{title}</h4>
                    <p className="text-brandSlate text-base font-bold leading-relaxed">{desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="faq" className="container mx-auto px-6 py-12">
        <ScrollReveal className="max-w-3xl mx-auto">
          <h3 className="mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Questions</h3>
          <div className="space-y-3">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm open:border-brandPink/40 transition-all">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-4 text-base font-extrabold text-brandGreen [&::-webkit-details-marker]:hidden">
                  <span>{q}</span>
                  <ChevronDown size={20} className="flex-shrink-0 text-brandPink transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-5 text-base text-brandSlate font-bold leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section id="sponsor" className="container mx-auto px-6">
        <ScrollReveal className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-extrabold text-brandGreen uppercase tracking-tight mb-4">Interested in sponsoring our work?</h3>
          <p className="text-brandSlate text-lg font-bold leading-relaxed mb-6">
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