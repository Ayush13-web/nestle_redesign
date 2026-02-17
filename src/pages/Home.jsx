import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import UserSection from "../components/UserSection";
import Footer from "../components/Footer";

function Home({ darkMode, setDarkMode }) {
  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <UserSection />
      <Footer />
    </>
  );
}

export default Home;
