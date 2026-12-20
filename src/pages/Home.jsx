import Hero from '../components/home/Hero.jsx';
// import Features from '../components/home/Features.jsx';
// import HowItWorks from '../components/home/HowItWorks.jsx';
import FinalCta from '../components/home/FinalCta.jsx';
import Gallery from '../components/Gallery.jsx';
import NotesSection from '../components/NotesSection.jsx';



export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <NotesSection />
      {/* <Features /> */}
      {/* <HowItWorks /> */}
      <FinalCta />
    </>
  );
}
