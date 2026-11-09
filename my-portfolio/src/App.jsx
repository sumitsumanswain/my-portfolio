
import HomePage from "./component-pages/Homepage";
import HeroLeftSection from "./component-pages/Heroleftsection";
import HeroRightSection from "./component-pages/Herorightsection";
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
