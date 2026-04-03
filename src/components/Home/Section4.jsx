import React from 'react';

// Custom icons as SVGs for pixel perfection
const PaperPlaneIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.899 4.887a.75.75 0 00-.773-.139l-16 6.5a.75.75 0 00.177 1.458l5.242 1.258a.75.75 0 00.589-.13l5.053-3.64 1.83 5.488a.75.75 0 001.29.245L21.325 5.59a.75.75 0 00-.426-.703z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.5 13L15.5 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NetworkIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="7" r="2.5" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="8" cy="15.5" r="2.5" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="16" cy="15.5" r="2.5" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M10 9l-1 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 9l1 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 15.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LightningBoltIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 3l-6 10h5l-1 8 8-11h-5l1-7z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HowDoWeDoItCard = ({ icon, title, description, isActive }) => {
  return (
    <div className={`w-full max-w-sm md:max-w-xs p-10 bg-white rounded-3xl text-center flex flex-col items-center gap-6 ${isActive ? 'shadow-2xl shadow-blue-500/10' : ''}`}>
      <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isActive ? 'bg-blue-600 text-white' : 'bg-blue-100/60 text-blue-500'}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="text-sm font-medium text-gray-600 max-w-xs leading-relaxed">{description}</p>
    </div>
  );
};

const Section4 = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-gradient-to-br from-blue-100/50 via-white to-neutral-100 overflow-hidden">
      
      {/* Background decoration connections lines */}
      <div className="absolute inset-0 z-0 hidden md:block w-full h-full">
        <svg width="100%" height="100%" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-[45%]" preserveAspectRatio="none">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#CBD5E1" />
            </marker>
          </defs>
          <path d="M480,450 C580,500, 680,400, 780,450" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 10" markerEnd="url(#arrow)"/>
          <path d="M1120,450 C1020,500, 920,400, 820,450" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 10" markerStart="url(#arrow)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center gap-16">
        {/* Header content */}
        <div className="text-center flex flex-col items-center gap-5">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            How Do We Do It
          </h2>
          <p className="text-base font-medium text-gray-600 max-w-xl leading-relaxed">
            Our Promoting Team operates across social networks to promote your profiles, build your online reputation, and run targeted marketing campaigns.
          </p>
        </div>

        {/* Card and connections section */}
        <div className="w-full flex flex-col items-center gap-12 md:flex-row md:justify-center md:items-stretch md:gap-8">
          <HowDoWeDoItCard
            icon={<PaperPlaneIcon />}
            title="Lorem Ipsum"
            description="An enim nullam tempor sapien gravida donec enim ipsum"
            isActive={false}
          />
          
          <HowDoWeDoItCard
            icon={<NetworkIcon />}
            title="Lorem Ipsum"
            description="An enim nullam tempor sapien gravida donec enim ipsum"
            isActive={true}
          />

          <HowDoWeDoItCard
            icon={<LightningBoltIcon />}
            title="Lorem Ipsum"
            description="An enim nullam tempor sapien gravida donec enim ipsum"
            isActive={false}
          />
        </div>
      </div>
    </section>
  );
};

export default Section4;