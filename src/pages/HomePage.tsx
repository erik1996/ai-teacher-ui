import { Box } from '@mui/material';
import React from 'react';
import AIFeaturesSection from '../components/HomePage/AIFeaturesSection';
import BenefitsSection from '../components/HomePage/BenefitsSection';
import CTASection from '../components/HomePage/CTASection';
import Footer from '../components/HomePage/Footer';
import HeroSection from '../components/HomePage/HeroSection';
import HowItWorksSection from '../components/HomePage/HowItWorksSection';
import Navigation from '../components/HomePage/Navigation';

export const HomePage: React.FC = () => {
  return (
    <Box>
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <AIFeaturesSection />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </Box>
  );
};
