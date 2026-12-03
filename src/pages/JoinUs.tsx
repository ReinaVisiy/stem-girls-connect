import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Zap, Award, Share2, UserPlus, MessageSquare, GraduationCap, HandHeart, Handshake, ExternalLink, Mail, Users, BookOpen, Megaphone, Search, Wrench, Building2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageHeader from '../components/PageHeader';
import Seo from '../components/Seo';
import PhotoGallery from '../components/PhotoGallery';
import { useSiteImage } from '../hooks/useSiteImage';
import { organization } from '../config/organization';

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
      icon: <Users color="#82246d" size={48} />
    },
    {
      title: "Professional Mentors",
      desc: "For professionals, researchers and experienced individuals who wish to share their knowledge, guide others and support the next generation of STEM leaders.",
      icon: <GraduationCap color="#82246d" size={48} />
    }
  ];

  const volunteerWays = [
    { title: "Program and event coordination", icon: <Building2 color="#82246d" size={32} /> },
    { title: "Training, facilitation and mentorship", icon: <GraduationCap color="#82246d" size={32} /> },
    { title: "Communications and content creation", icon: <Megaphone color="#82246d" size={32} /> },
    { title: "Research and community outreach", icon: <Search color="#82246d" size={32} /> },
    { title: "Technical and administrative support", icon: <Wrench color="#82246d" size={32} /> }
  ];

  const collaborationAreas = [
    { title: "Program development and implementation", icon: <BookOpen color="#82246d" size={32} /> },
    { title: "Program and event sponsorship", icon: <Award color="#82246d" size={32} /> },
    { title: "Mentorship and professional development", icon: <Heart color="#82246d" size={32} /> },
    { title: "Educational and community outreach", icon: <Megaphone color="#82246d" size={32} /> },
    { title: "Research and knowledge sharing", icon: <Search color="#82246d" size={32} /> }
  ];

  const buttonClass = "inline-flex items-center justify-center space-x-3 bg-brandPink text-white px-8 py-4 rounded-2xl font-extrabold hover:scale-105 transition-all shadow-lg shadow-brandPink/20 uppercase tracking-widest text-sm";
  const outlineButtonClass = "inline-flex items-center justify-center space-x-3 bg-white dark:bg-slate-800 text-brandPink border-2 border-brandPink/20 px-8 py-4 rounded-2xl font-extrabold hover:scale-105 hover:border-brandPink transition-all uppercase tracking-widest text-sm";
  const cardClass = "bg-[#486e7c]/5 dark:bg-white/5 p-8 rounded-[40px] border border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all";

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

      <section id="choose-your-path" className="container mx-auto px-6 py-16">
        <ScrollReveal className="text-center max-w-3xl mx-auto">
          <p className="text-brandSlate text-lg font-bold leading-relaxed">
            Whether you wish to become a member, contribute your skills as a volunteer or collaborate with us as a partner, there are different ways to be part of our mission.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#membership" className={buttonClass}><UserPlus size={18} /><span>Become a Member</span></a>
            <a href="#volunteer" className={buttonClass}><HandHeart size={18} /><span>Volunteer With Us</span></a>
            <a href="#partnerships" className={buttonClass}><Handshake size={18} /><span>Partner With Us</span></a>
          </div>
        </ScrollReveal>
      </section>

      <section id="join-photo" className="container mx-auto px-6">
        <PhotoGallery images={[{ src: heroPhoto.src, alt: heroPhoto.alt }]}>
          {(open) => (
            <ScrollReveal className="max-w-4xl mx-auto mb-16 rounded-[50px] overflow-hidden shadow-2xl border-4 border-brandPink/10 aspect-[3/2]">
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

      <section id="membership" className="container mx-auto px-6 pb-16 scroll-mt-24">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">Become a Member</h2>
          <div className="h-1.5 w-24 bg-brandPink mx-auto mt-4 rounded-full"></div>
          <p className="text-brandSlate text-lg font-bold leading-relaxed max-w-3xl mx-auto mt-8">
            Join a growing community of STEM students, professionals and enthusiasts dedicated to supporting, inspiring and empowering girls and young women in STEM.
          </p>
          <p className="text-brandSlate text-lg font-bold leading-relaxed max-w-3xl mx-auto mt-4">
            Through membership, you can connect with like-minded people, share experiences, access opportunities for personal and professional development, and help advance our mission.
          </p>
        </ScrollReveal>

        <ScrollReveal className="text-center mb-8">
          <h3 className="text-xl font-extrabold text-brandGreen uppercase tracking-tight">Membership Categories</h3>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {categories.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 100} className={`${cardClass} flex flex-col`}>
              <div className="mb-6 p-5 bg-white dark:bg-slate-800 rounded-3xl shadow-sm w-fit">{c.icon}</div>
              <h4 className="text-2xl font-extrabold text-brandGreen mb-4 uppercase tracking-tight">{c.title}</h4>
              <p className="text-brandSlate text-lg text-justify leading-relaxed font-bold">{c.desc}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="max-w-4xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-[50px] shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700">
          <div className="p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <UserPlus color="#82246d" size={40} className="flex-shrink-0" />
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-2xl font-extrabold text-brandGreen uppercase">Become an Official Member</h3>
              <p className="text-brandSlate text-sm font-bold mt-1">Complete the official membership form to become a registered member of STEM Girls Connect.</p>
            </div>
            <a
              href={organization.forms.membership}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-shrink-0 ${buttonClass}`}
            >
              <span>Apply for Membership</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </ScrollReveal>
      </section>

      <section id="benefits" className="bg-white dark:bg-slate-800 py-6">
        <div className="container mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">What’s in it for you?</h2>
            <p className="text-brandSlate font-bold mt-2 uppercase tracking-widest text-xs italic">Benefits of Joining STEM Girls Connect</p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:[grid-template-columns:repeat(auto-fit,minmax(260px,300px))] lg:justify-center gap-8 max-w-7xl mx-auto">
            {perks.map((perk, i) => (
              <ScrollReveal key={i} delay={i * 100} className="bg-[#486e7c]/5 dark:bg-white/5 p-10 rounded-[40px] border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all text-center flex flex-col items-center">
                <div className="mb-6">{perk.icon}</div>
                <h4 className="text-xl font-extrabold text-brandGreen mb-4 uppercase">{perk.title}</h4>
                <p className="text-brandSlate text-sm font-bold leading-relaxed text-justify">{perk.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="volunteer" className="container mx-auto px-6 py-16 scroll-mt-24">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">Volunteer With Us</h2>
          <div className="h-1.5 w-24 bg-brandPink mx-auto mt-4 rounded-full"></div>
          <p className="text-brandSlate text-lg font-bold leading-relaxed max-w-3xl mx-auto mt-8">
            Contribute your time, skills and expertise to initiatives that empower girls and young women in STEM. We welcome people from diverse backgrounds who are passionate about our mission.
          </p>
        </ScrollReveal>

        <ScrollReveal className="text-center mb-8">
          <h3 className="text-xl font-extrabold text-brandGreen uppercase tracking-tight">Ways to Volunteer</h3>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {volunteerWays.map((w, i) => (
            <ScrollReveal key={w.title} delay={i * 80} className={`${cardClass} flex items-center gap-5`}>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex-shrink-0">{w.icon}</div>
              <p className="text-brandSlate font-bold leading-snug">{w.title}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="max-w-4xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-[50px] shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700">
          <div className="p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <Mail color="#82246d" size={40} className="flex-shrink-0" />
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-2xl font-extrabold text-brandGreen uppercase">How to Volunteer</h3>
              <p className="text-brandSlate text-sm font-bold mt-1">
                Send your CV and a short description of how you plan to volunteer to{' '}
                <a href="mailto:volunteer@stemgirlsconnect.org" className="text-brandPink underline underline-offset-2">volunteer@stemgirlsconnect.org</a>.
              </p>
            </div>
            <a
              href="mailto:volunteer@stemgirlsconnect.org?subject=Volunteer%20Application"
              className={`flex-shrink-0 ${buttonClass}`}
            >
              <span>Volunteer With Us</span>
            </a>
          </div>
        </ScrollReveal>
      </section>

      <section id="partnerships" className="container mx-auto px-6 py-16 scroll-mt-24">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brandGreen uppercase tracking-tighter">Partner With Us</h2>
          <div className="h-1.5 w-24 bg-brandPink mx-auto mt-4 rounded-full"></div>
          <p className="text-brandSlate text-lg font-bold leading-relaxed max-w-3xl mx-auto mt-8">
            Meaningful collaboration is essential to creating lasting opportunities for girls and young women in STEM. STEM Girls Connect welcomes partnerships with educational institutions, research organizations, companies, nonprofits and development partners who share our commitment to gender equality in STEM.
          </p>
        </ScrollReveal>

        <ScrollReveal className="text-center mb-8">
          <h3 className="text-xl font-extrabold text-brandGreen uppercase tracking-tight">Areas of Collaboration</h3>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {collaborationAreas.map((w, i) => (
            <ScrollReveal key={w.title} delay={i * 80} className={`${cardClass} flex items-center gap-5`}>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex-shrink-0">{w.icon}</div>
              <p className="text-brandSlate font-bold leading-snug">{w.title}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="max-w-4xl mx-auto mt-12 text-center">
          <h3 className="text-xl font-extrabold text-brandGreen uppercase tracking-tight mb-3">Discover Our Work</h3>
          <p className="text-brandSlate font-bold mb-6">Explore our programs and reports to learn more about our work and the communities we serve.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programs" className={outlineButtonClass}><span>Explore Our Programs</span></Link>
            <Link to="/impact" className={outlineButtonClass}><span>View Our Reports</span></Link>
          </div>
        </ScrollReveal>

        <ScrollReveal className="max-w-4xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-[50px] shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700">
          <div className="p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <Handshake color="#82246d" size={40} className="flex-shrink-0" />
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-2xl font-extrabold text-brandGreen uppercase">Get in Touch</h3>
              <p className="text-brandSlate text-sm font-bold mt-1">
                To explore collaboration, contact us at{' '}
                <a href="mailto:partnerships@stemgirlsconnect.org" className="text-brandPink underline underline-offset-2">partnerships@stemgirlsconnect.org</a>.
              </p>
            </div>
            <a
              href="mailto:partnerships@stemgirlsconnect.org?subject=Partnership%20Enquiry"
              className={`flex-shrink-0 ${buttonClass}`}
            >
              <span>Partner With Us</span>
            </a>
          </div>
        </ScrollReveal>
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