import "./App.scss";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Main from "./components/Main/Main";
import Steps from "./components/Steps/Steps";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <div className="container">
        <Header />
        <Hero />
        <Main />
        <Steps />
      </div>
      <Footer />
    </>
  );
}

export default App;