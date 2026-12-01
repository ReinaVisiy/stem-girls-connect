import React from 'react';
import { Layers, Users2, Award, Briefcase, Network, Megaphone } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageHeader from '../components/PageHeader';
import Seo from '../components/Seo';
import HomeSlideshow from '../components/HomeSlideshow';
import ProgramsList from '../components/programs/ProgramsList';

const pillars = [
  {
    title: 'Skills & Training',
    icon: Layers,
    description:
      'Practical STEM, digital, leadership, and professional skills training designed to help girls and young women build confidence and prepare for future opportunities.',
  },
  {
    title: 'Mentorship',
    icon: Users2,
    description:
      'Connecting girls and young women with STEM professionals and experienced peers who can provide guidance, encouragement, and career support.',
  },
  {
    title: 'Opportunities',
    icon: Award,
    description:
      'Helping members discover scholarships, fellowships, training programs, grants, competitions, and other educational or professional opportunities in STEM.',
  },
  {
    title: 'Career Development',
    icon: Briefcase,
    description:
      'Supporting girls and young women with school applications, scholarship applications, grant writing, career preparation, and professional development.',
  },
  {
    title: 'Leadership & Networking',
    icon: Network,
    description:
      'Creating spaces for girls and young women to connect with peers and professionals, strengthen their leadership skills, and build valuable personal and professional networks.',
  },
  {
    title: 'Outreach & Advocacy',
    icon: Megaphone,
    description:
      'Reaching schools and communities to encourage girls to explore STEM, while raising awareness around issues that affect the participation and advancement of girls and women in STEM.',
  },
];

const Programs: React.FC = () => {
  return (
    <div className="pb-24">
      <Seo
        title="Our Programs | STEM Girls Connect"
        description="Explore STEM Girls Connect's programs, mentorship, and outreach activities supporting girls and young women in STEM."
        path="/programs"
      />
      <PageHeader 
        title="Our Programs" 
        subtitle="Turning Passion Into Profession Through STEM Training and Mentorship" 
      />

      <section id="programs-overview" className="container mx-auto px-6 py-20">
        <ScrollReveal id="programs-intro" className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-xl md:text-2xl text-brandSlate font-medium leading-relaxed text-justify">
            We create opportunities for girls and young women to learn, grow, connect, and build their futures in STEM through training, mentorship, career support, outreach, and access to opportunities.
          </p>
          <div className="h-1.5 w-24 bg-brandPink mx-auto mt-10 rounded-full"></div>
        </ScrollReveal>

        <ScrollReveal id="programs-slideshow" delay={100}>
          <HomeSlideshow />
        </ScrollReveal>

        <div id="program-pillars" className="grid md:[grid-template-columns:repeat(auto-fit,minmax(300px,380px))] md:justify-center gap-12 mb-24">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delay={i * 100} className="sgc-card flex flex-col p-10 rounded-[50px] hover:shadow-xl transition-all">
                <Icon color="#82246d" size={28} className="mb-6" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-brandInk mb-4 tracking-tight">{pillar.title}</h3>
                <p className="text-base leading-relaxed text-brandSlate">{pillar.description}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <ProgramsList />
    </div>
  );
};

export default Programs;