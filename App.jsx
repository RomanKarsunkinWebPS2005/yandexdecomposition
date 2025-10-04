/** App: корневой компонент, собирает весь интерфейс из маленьких компонент. */
import React from 'react';
import TopNewsStrip from './components/TopNewsStrip';
import Header from './components/Header';
import AdBanner from './components/AdBanner';
import BannerWide from './components/BannerWide';
import WeatherWidget from './components/WeatherWidget';
import CurrencyTicker from './components/CurrencyTicker';
import MapCard from './components/MapCard';
import NewsSection from './components/NewsSection';
import PopularLinks from './components/PopularLinks';
import WorkOnMistakes from './components/WorkOnMistakes';
import Teleprogram from './components/Teleprogram';
import Efyr from './components/Efyr';
import Footer from './components/Footer';

export default function App(){
  return (
    <div className="app">
      <TopNewsStrip />
      <Header />
      <AdBanner />

      <main className="container">
        <div className="left">
          <BannerWide />
          <section className="widgets-row">
            <WeatherWidget />
            <CurrencyTicker />
            <MapCard />
          </section>
          <NewsSection />
          <PopularLinks />
        </div>
        <aside className="right">
          <WorkOnMistakes />
          <Teleprogram />
          <Efyr />
        </aside>
      </main>

      <Footer />
    </div>
  );
}
