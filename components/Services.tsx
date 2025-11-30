import React from 'react';
import { PenTool, Share2, Target, BarChart, Search, Bot } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'copy',
    title: 'Copywriting',
    description: 'Persuasive words that sell. We craft compelling narratives for your website, emails, and ads.',
    icon: PenTool,
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 'social',
    title: 'Social Strategy',
    description: 'Build a community, not just a following. Data-backed content calendars and engagement strategies.',
    icon: Share2,
    gradient: 'from-orange-400 to-pink-600',
  },
  {
    id: 'meta',
    title: 'Meta Ads',
    description: 'High-ROAS campaigns on Facebook and Instagram targeting your ideal customer profile.',
    icon: Target,
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    id: 'google',
    title: 'Google Ads',
    description: 'Capture intent. We place your brand at the top of search results when customers are ready to buy.',
    icon: BarChart,
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Long-term organic growth. Technical SEO, content strategy, and backlink building.',
    icon: Search,
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    description: 'Save time and reduce errors. We implement AI agents and Zapier workflows to streamline operations.',
    icon: Bot,
    gradient: 'from-yellow-400 to-orange-500',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-secondary tracking-wide uppercase">Our Expertise</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Everything you need to <span className="text-primary">dominate</span> your market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative p-8 bg-card border border-white/5 rounded-2xl hover:border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity`}>
                <service.icon className="w-24 h-24 text-white" />
              </div>
              
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${service.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6 flex items-center text-sm font-medium text-white/60 group-hover:text-white transition-colors cursor-pointer">
                Learn more <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;