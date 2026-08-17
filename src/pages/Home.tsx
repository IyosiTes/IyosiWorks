import Hero from "../components/sections/Hero"
import CurrentStatus from "../components/sections/CurrentStatus";
import SelectedWork from "../components/sections/SelectedWork";
import AboutPreview from "../components/sections/AboutPreview";
import TechnicalFocus from "../components/sections/TechnicalFocus";
import ContactCTA from "../components/sections/contactCTA";

function Home() {
  return (
    <>
      <Hero />
      <CurrentStatus />
      <SelectedWork />
       <AboutPreview />
       <TechnicalFocus />
       <ContactCTA />
    </>
  );
}

export default Home;