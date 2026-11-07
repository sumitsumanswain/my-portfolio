import './background.css';
import './navigation.css'
function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <header className="site-header">
          <a className="brand" href="#home">
            Sumitdev.
          </a>

          <nav
            className="site-nav"
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a className="active" href="#home" aria-current="page">
              <span>HOME</span>
            </a>

            <a href="#work">
              <span>WORK</span>
            </a>

            <a href="#about">
              <span>ABOUT</span>
            </a>

            <a href="#project">
              <span>PROJECT</span>
            </a>
          </nav>

          <button className="menu-toggle" type="button">
            <img
              src="/images/icons/menu-icon.svg"
              alt="Menu"
              className="menu-icon"
            />
          </button>
        </header>

        <canvas id="dots" aria-hidden="true"></canvas>
      </section>
    </>
  );
}

export default HomePage;
