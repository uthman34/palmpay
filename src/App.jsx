import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PalmNavbar from './components/PalmNavbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Features from './components/FeatureDetail';
import TransferFeature from './components/TransferFeature';
import SavingsFeature from './components/SavingsFeature';
import CardFeature from './components/CardFeature';
import CreditFeature from './components/CreditFeature'; 
import CashbackFeature from './components/CashbackFeature';
import InsuranceFeature from './components/InsuranceFeature';
import Security from './components/Security';
import Testimonials from './components/Testimonials';
import DownloadCTA from './components/DownloadCTA';
import Footer from './components/Footer';
import Footer2 from './components/Footer2';

function App() {
  return (
    <div className="App">
      <PalmNavbar />
      <Hero />
      <StatsBar />
      <Features/>
      <TransferFeature/>
      <SavingsFeature/>
      <CardFeature/>
      <CreditFeature/>
      <CashbackFeature/>
      <InsuranceFeature/>
      <Security/>
      <Testimonials/>
      <DownloadCTA/>
      <Footer/>
      <Footer2/>
    </div>
  );
}

export default App;