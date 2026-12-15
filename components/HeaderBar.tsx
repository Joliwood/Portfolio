import { IoClose } from "react-icons/io5";
import { Link as ScrollLink } from "react-scroll";
import { RxHamburgerMenu } from "react-icons/rx";
import Link from "next/link";
import React, { useState } from "react";

import CvDownloadButton from "./CvDownloadButton";
import ThemeButton from "./ThemeButton";

import { headerBarStyles } from "#styles";
import { Logo } from "#svg";

const HeaderBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={headerBarStyles.headerBarArea}>
      <div className={headerBarStyles.headerBarMain}>
        <ScrollLink to="homeArea" href="#homeArea" aria-label="Accueil" smooth offset={-250} duration={500}>
          <Logo />
        </ScrollLink>

        <div className={headerBarStyles.themeSwitchContainerSmallDevices}>
          <ThemeButton />
        </div>

        <button
          type="button"
          className={headerBarStyles.menuButton}
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <IoClose aria-hidden="true" />
          ) : (
            <RxHamburgerMenu aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="main-navigation"
        aria-label="Navigation principale"
        className={`${headerBarStyles.headerBarButtonsEnsemble}${isMenuOpen ? ` ${headerBarStyles.headerBarMenuOpen}` : ""}`}
      >
        <ScrollLink
          to="homeArea"
          spy
          smooth
          offset={-250}
          duration={500}
          onClick={() => setIsMenuOpen(false)}
        >
          <button type="button" className={headerBarStyles.headerBarButton}>
            <h3>Accueil</h3>
          </button>
        </ScrollLink>
        <ScrollLink
          to="competencesArea"
          spy
          smooth
          offset={-150}
          duration={500}
          onClick={() => setIsMenuOpen(false)}
        >
          <button type="button" className={headerBarStyles.headerBarButton}>
            <h3>Compétences</h3>
          </button>
        </ScrollLink>
        <ScrollLink
          to="myProjectsArea"
          spy
          smooth
          offset={-150}
          duration={500}
          onClick={() => setIsMenuOpen(false)}
        >
          <button type="button" className={headerBarStyles.headerBarButton}>
            <h3>Portfolio</h3>
          </button>
        </ScrollLink>
        <ScrollLink
          to="myExperienceArea"
          spy
          smooth
          offset={-150}
          duration={500}
          onClick={() => setIsMenuOpen(false)}
        >
          <button type="button" className={headerBarStyles.headerBarButton}>
            <h3>Mon expérience</h3>
          </button>
        </ScrollLink>
        <Link
          href="/contact"
          className={headerBarStyles.headerBarButton}
          onClick={() => setIsMenuOpen(false)}
        >
          <h3>Contact</h3>
        </Link>
        <CvDownloadButton />
        <div className={headerBarStyles.themeSwitchContainer}>
          <ThemeButton />
        </div>
      </nav>
    </header>
  );
};

export default HeaderBar;
