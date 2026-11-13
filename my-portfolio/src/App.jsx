
import HomePage from "./component-pages/Homepage-components/Homepage";
import HeroLeftSection from "./component-pages/Homepage-components/Heroleftsection";
import HeroRightSection from "./component-pages/Homepage-components/Herorightsection";
import ServicePage from "./component-pages/Homepage-components/Servicepage-components/Servicepage.jsx";
import "./App.css";

function App() {
  return (
    <>
      <HomePage>
        <HeroLeftSection />
        <HeroRightSection />
      </HomePage>
      <ServicePage />
    </>
  );
}

export default App;
