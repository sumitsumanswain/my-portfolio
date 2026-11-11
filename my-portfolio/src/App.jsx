
import HomePage from "./component-pages/Homepage-components/Homepage";
import HeroLeftSection from "./component-pages/Homepage-components/Heroleftsection";
import HeroRightSection from "./component-pages/Homepage-components/Herorightsection";
import "./App.css";

function App() {
  return (
    <HomePage>
      <HeroLeftSection />
      <HeroRightSection />
    </HomePage>
  );
}

export default App;
