'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from './AboutHero';
import TeamSection from './TeamSection';
import CompanyHistory from './CompanyHistory';
import ValuesSection from './ValuesSection';
import StatsSection from './StatsSection';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <AboutHero />
      <StatsSection />
      <CompanyHistory />
      <ValuesSection />
      <TeamSection />

      <Footer />
    </div>
  );
}