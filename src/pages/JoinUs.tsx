import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Zap, Award, Share2, UserPlus, MessageSquare, GraduationCap, HandHeart, Handshake, ExternalLink, CheckCircle2, Mail, Users, BookOpen, Megaphone, Search, Wrench, Building2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageHeader from '../components/PageHeader';
import Seo from '../components/Seo';
import PhotoGallery from '../components/PhotoGallery';
import { useSiteImage } from '../hooks/useSiteImage';
import { organization } from '../config/organization';

function trackPartnershipEmailClick() {
  const gtag = (window as Window & {
    gtag?: (command: 'event', name: 'conversion', parameters: { send_to: string }) => void;
  }).gtag;
  gtag?.('event', 'conversion', { send_to: 'AW-18608742090/jYTSCPa7y8QdEMq9q6lF' });
}

const JoinUs: React.FC = () => {
  const heroPhoto = useSiteImage('joinus_hero', '/Group SGC pic.jpg', 'STEM Girls Connect celebrating International Day of Girls and Women in Science');

  const perks = [
    {
      title: "Mentorship",
      desc: "Direct connection with STEM professionals and peers for academic and career growth.",
      icon: <Heart color="#82246d" size={40} />
    },
    {
      title: "Skills",
      desc: "Practical STEM and leadership training to help you compete for scholarships, grants, and career opportunities.",
      icon: <Zap color="#82246d" size={40} />
    },
    {
      title: "Opportunities",
      desc: "Access to scholarship, grant, and funding opportunities in STEM fields.",
      icon: <Award color="#82246d" size={40} />
    },
    {
      title: "Networking",
      desc: "Connections with peers and professionals across engineering, medical sciences, ICT, agriculture, mathematics, and more.",
      icon: <Share2 color="#82246d" size={40} />
    }
  ];

  const categories = [
    {
      title: "Peer Mentors",
      desc: "For students and individuals in the early stages of their STEM journey who wish to learn, grow, exchange knowledge and support their peers.",
      icon: <Users color="#82246d" size={22} />
    },
    {
      title: "Professional Mentors",
      desc: "For professionals, researchers and experienced individuals who wish to share their knowledge, guide others and support the next generation of STEM leaders.",
      icon: <GraduationCap color="#82246d" size={22} />
    }
  ];

  const volunteerWays = [
    { title: "Program and event coordination", icon: <Building2 color="#82246d" size={22} /> },
    { title: "Training, facilitation and mentorship", icon: <GraduationCap color="#82246d" size={22} /> },
    { title: "Communications and content creation", icon: <Megaphone color="#82246d" size={22} /> },
    { title: "Research and community outreach", icon: <Search color="#82246d" size={22} /> },
    { title: "Technical and administrative support", icon: <Wrench color="#82246d" size={22} /> }
  ];

  const collaborationAreas = [
    { title: "Program development and implementation", icon: <BookOpen color="#82246d" size={22} /> },
    { title: "Program and event sponsorship", icon: <Award color="#82246d" size={22} /> },
    { title: "Mentorship and professional development", icon: <Heart color="#82246d" size={22} /> },
    { title: "Educational and community outreach", icon: <Megaphone color="#82246d" size={22} /> },
    { title: "Research and knowledge sharing", icon: <Search color="#82246d" size={22} /> }
  ];

  const buttonClass = "inline-flex items-center justify-center space-x-3 bg-brandPink text-white px-8 py-4 rounded-2xl font-extrabold hover:scale-105 transition-all shadow-lg shadow-brandPink/20 uppercase tracking-widest text-sm";
  const outlineButtonClass = "inline-flex items-center justify-center space-x-3 bg-white dark:bg-slate-800 text-brandPink border-2 border-brandPink/20 px-6 py-3 rounded-2xl font-extrabold hover:border-brandPink transition-all uppercase tracking-widest text-xs";
  const bodyClass = "text-brandSlate text-lg font-bold leading-relaxed";

  const SectionHeading = ({ children }: { children: React.ReactNode }) => (
    <div className="mb-6">
      <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">{children}</h2>
      <div className="h-1.5 w-24 bg-brandPink mt-4 rounded-full"></div>
    </div>
  );

  const MiniCard = ({ icon, title, desc, tint }: { icon: React.ReactNode; title: string; desc?: string; tint: 'white' | 'soft' }) => (
    <div className={`${tint === 'white' ? 'bg-white dark:bg-slate-800' : 'bg-[#486e7c]/5 dark:bg-white/5'} rounded-2xl border border-gray-100 dark:border-slate-700 p-4 flex flex-col gap-2`}>
      <div className="w-fit">{icon}</div>
      <h3 className="text-sm font-extrabold text-brandGreen leading-snug">{title}</h3>
      {desc && <p className="text-brandSlate text-xs font-semibold leading-relaxed">{desc}</p>}
    </div>
  );

  return (
    <div className="pb-24">
      <Seo
        title="Join Us | STEM Girls Connect"
        description="Join STEM Girls Connect and become part of a community empowering girls and young women pursuing STEM."
        path="/join"
      />
      <PageHeader 
        title="Join Us" 
        subtitle="Be part of a community committed to advancing the participation, growth and leadership of girls and young women in STEM." 
      />

      <section id="choose-your-path" className="container mx-auto px-6 pt-12 pb-10">
        <ScrollReveal className="max-w-3xl mx-auto">
          <p className={bodyClass}>
            Whether you wish to become a member, contribute your skills as a volunteer or collaborate with us as a partner, there are different ways to be part of our mission.
          </p>
          <p className="mt-4 text-base font-bold text-brandSlate">
            <a href="#membership" className="text-brandPink underline underline-offset-2">Membership</a>
            {' · '}
            <a href="#volunteer" className="text-brandPink underline underline-offset-2">Volunteer</a>
            {' · '}
            <a href="#partnerships" className="text-brandPink underline underline-offset-2">Partnerships</a>
          </p>
        </ScrollReveal>
      </section>

      <section id="join-photo" className="container mx-auto px-6">
        <PhotoGallery images={[{ src: heroPhoto.src, alt: heroPhoto.alt }]}>
          {(open) => (
            <ScrollReveal className="max-w-4xl mx-auto mb-12 rounded-[50px] overflow-hidden shadow-2xl border-4 border-brandPink/10 aspect-[3/2]">
              <img
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                onClick={() => open(0)}
                className="w-full h-full object-cover object-top cursor-zoom-in"
              />
            </ScrollReveal>
          )}
        </PhotoGallery>
      </section>

      <section id="membership" className="py-12 scroll-mt-24">
        <div className="container mx-auto px-6">
          <ScrollReveal className="max-w-3xl mx-auto">
            <SectionHeading>Become a Member</SectionHeading>
            <p className={bodyClass}>
              Join a growing community of STEM students, professionals and enthusiasts dedicated to supporting, inspiring and empowering girls and young women in STEM.
            </p>
            <p className={`${bodyClass} mt-4`}>
              Through membership, you can connect with like-minded people, share experiences, access opportunities for personal and professional development, and help advance our mission.
            </p>

            <h3 className="mt-10 mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Membership categories</h3>
            <div className="space-y-5">
              {categories.map((c) => (
                <div key={c.title} className="bg-[#486e7c]/5 dark:bg-white/5 rounded-[32px] border border-gray-100 dark:border-slate-700 p-6 flex items-start gap-5">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex-shrink-0">{c.icon}</div>
                  <div>
                    <h4 className="text-xl font-extrabold text-brandGreen uppercase tracking-tight mb-2">{c.title}</h4>
                    <p className="text-brandSlate text-base font-bold leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-10 mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">What's in it for you?</h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {perks.map((perk) => (
                <li key={perk.title} className="flex items-start gap-3">
                  <CheckCircle2 color="#82246d" size={20} className="mt-1 flex-shrink-0" aria-hidden="true" />
                  <p className="text-base text-brandSlate font-bold leading-relaxed">
                    <span className="font-extrabold text-brandGreen">{perk.title}.</span> {perk.desc}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-base text-brandSlate font-bold flex-grow">
                Complete the official membership form to become a registered member of STEM Girls Connect.
              </p>
              <a href={organization.forms.membership} target="_blank" rel="noopener noreferrer" className={`flex-shrink-0 ${buttonClass}`}>
                <span>Apply for Membership</span>
                <ExternalLink size={18} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="volunteer" className="py-12 scroll-mt-24 bg-[#486e7c]/5 dark:bg-white/5">
        <div className="container mx-auto px-6">
          <ScrollReveal className="max-w-3xl mx-auto">
            <SectionHeading>Volunteer With Us</SectionHeading>
            <p className={bodyClass}>
              Make a meaningful contribution to advancing opportunities for girls and young women in STEM by sharing your time, skills and expertise.
            </p>
            <p className={`${bodyClass} mt-4`}>
              Whether your interests lie in mentorship, program delivery, research, technology, communications or community outreach, we welcome individuals who share our vision.
            </p>

            <h3 className="mt-10 mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Ways to volunteer</h3>
            <div className="grid grid-cols-2 gap-3">
              {volunteerWays.map((w) => (
                <MiniCard key={w.title} icon={w.icon} title={w.title} tint="white" />
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-base text-brandSlate font-bold flex-grow">
                To express your interest, send your CV and a brief description of how you would like to contribute to{' '}
                <a href="mailto:volunteer@stemgirlsconnect.org" className="text-brandPink underline underline-offset-2">volunteer@stemgirlsconnect.org</a>.
              </p>
              <a href="mailto:volunteer@stemgirlsconnect.org?subject=Volunteer%20Application" className={`flex-shrink-0 ${buttonClass}`}>
                <span>Volunteer With Us</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="partnerships" className="py-12 scroll-mt-24">
        <div className="container mx-auto px-6">
          <ScrollReveal className="max-w-3xl mx-auto">
            <SectionHeading>Partner With Us</SectionHeading>
            <p className={bodyClass}>
              We believe that meaningful and sustainable change is achieved through collaboration.
            </p>
            <p className={`${bodyClass} mt-4`}>
              STEM Girls Connect welcomes partnerships with educational institutions, research organizations, companies, nonprofits and development partners committed to advancing gender equity, education and opportunities for girls and young women in STEM.
            </p>

            <h3 className="mt-10 mb-4 text-xl font-extrabold text-brandGreen uppercase tracking-tight">Areas of collaboration</h3>
            <div className="grid grid-cols-2 gap-3">
              {collaborationAreas.map((w) => (
                <MiniCard key={w.title} icon={w.icon} title={w.title} tint="soft" />
              ))}
            </div>

            <p className={`${bodyClass} mt-8`}>
              Explore our programs and reports to learn more about our work and the impact of our initiatives.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link to="/programs" className={outlineButtonClass}><span>Explore Our Programs</span></Link>
              <Link to="/impact" className={outlineButtonClass}><span>View Our Reports</span></Link>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-base text-brandSlate font-bold flex-grow">
                For partnership enquiries, contact us at{' '}
                <a
                  href="mailto:partnerships@stemgirlsconnect.org"
                  onClick={trackPartnershipEmailClick}
                  className="text-brandPink underline underline-offset-2"
                >
                  partnerships@stemgirlsconnect.org
                </a>, call us at <a href={organization.contact.phoneHref} className="text-brandPink underline underline-offset-2">{organization.contact.phone}</a> or message us on <a href={organization.contact.whatsappHref} className="text-brandPink underline underline-offset-2">WhatsApp</a>.
              </p>
              <a
                href="mailto:partnerships@stemgirlsconnect.org?subject=Partnership%20Enquiry"
                onClick={trackPartnershipEmailClick}
                className={`flex-shrink-0 ${buttonClass}`}
              >
                <span>Partner With Us</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="join-community" className="bg-brandPink py-16 text-white mb-24 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <ScrollReveal>
            <MessageSquare color="#FFFFFF" size={48} className="mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl font-extrabold mb-4 uppercase tracking-tighter">Join Our Community</h2>
            <p className="mb-10 opacity-90 max-w-xl mx-auto font-medium">Join our WhatsApp community for STEM opportunities, updates, conversations, and events.</p>
            <a 
              href={organization.social.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white dark:bg-slate-800 text-brandPink px-10 py-4 rounded-2xl font-extrabold hover:scale-105 transition-all shadow-2xl uppercase tracking-widest text-sm"
            >
              <span>Join Community</span>
            </a>
          </ScrollReveal>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      </section>
    </div>
  );
};

export default JoinUs;
