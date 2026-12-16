import React from "react";
import PageHead from "../components/PageHead";

import {
  Competences,
  Footer,
  HeaderBar,
  Home,
  MyExperiences,
  MyProjects,
  ReturnTopScroller,
} from "#components";

const App = () => {
  return (
    <div className="App">
      <PageHead page="home" />

      <a className="skipLink" href="#contenu">Aller au contenu principal</a>

      <HeaderBar />
      <main id="contenu" tabIndex={-1}>
        <Home />
        <Competences />
        <MyProjects />
        <MyExperiences />
        <ReturnTopScroller />
      </main>
      <Footer />
    </div>
  );
};

export default App;
