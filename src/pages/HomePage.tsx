import React from 'react';
import { Hero } from '../components/Hero';
import { News } from '../components/News';
import { Teachers } from '../components/Teachers';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { PartnersPage } from './PartnersPage';

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <News />
      <Teachers />
      <PartnersPage />
      <About />
      <Contact />
    </>
  );
};