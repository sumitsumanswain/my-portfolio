
import HomePage from "./component-pages/Homepage-components/Homepage";
import HeroLeftSection from "./component-pages/Homepage-components/Heroleftsection";
import HeroRightSection from "./component-pages/Homepage-components/Herorightsection";
import ServicePage from "./component-pages/Homepage-components/Servicepage-components/Servicepage.jsx";
import ContactForm from "./component-pages/Homepage-components/Contactform-components/Contactform.jsx";
import Footer from "./component-pages/Homepage-components/Footer-components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <HomePage>
        <HeroLeftSection />
        <HeroRightSection />
      </HomePage>
      <ServicePage />
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
