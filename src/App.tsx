import Header from './components/Header';
import Footer from './components/Footer';
import SchemaMarkup from './components/SchemaMarkup';
import Hero from './sections/Hero';
import Palvelut from './sections/Palvelut';
import PerformanceLab from './sections/PerformanceLab';
import Kamppailu from './sections/Kamppailu';
import Tapahtumat from './sections/Tapahtumat';
import Blogi from './sections/Blogi';
import Kauppa from './sections/Kauppa';
import Asiakaspalautteet from './sections/Asiakaspalautteet';
import Yhteys from './sections/Yhteys';

function App() {
  const organizationSchema = {
    name: 'Menestyksen Tekijät',
    url: 'https://menestyksentekijat.fi',
    logo: 'https://menestyksentekijat.fi/logo.png',
    description: 'Menestyksen Tekijät® on kattava valmennus- ja treenipalvelu kilpaurheilijoille ja kunnianhimoisille harrastajille.',
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      <SchemaMarkup type="organization" data={organizationSchema} />
      <Header />
      <main>
        <Hero />
        <Palvelut />
        <PerformanceLab />
        <Kamppailu />
        <Tapahtumat />
        <Blogi />
        <Kauppa />
        <Asiakaspalautteet />
        <Yhteys />
      </main>
      <Footer />
    </div>
  );
}

export default App;
