import { IoClose } from "react-icons/io5";
import { Link as ScrollLink } from "react-scroll";
import { RxHamburgerMenu } from "react-icons/rx";
import Link from "next/link";
import { useRef, useState } from "react";

import CvDownloadButton from "./CvDownloadButton";
import useReducedMotion from "./useReducedMotion";
import ThemeButton from "./ThemeButton";

import { headerBarStyles } from "#styles";
import { Logo } from "#svg";

const sections = [
  { id: "homeArea", label: "Accueil", offset: -250 },
  { id: "competencesArea", label: "Compétences", offset: -150 },
  { id: "myProjectsArea", label: "Portfolio", offset: -150 },
  { id: "myExperienceArea", label: "Mon expérience", offset: -150 },
];

const HeaderBar = () => {
  const menuButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function goToSection(id: string) {
    setIsMenuOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  }

  return (
    <header
      className={headerBarStyles.headerBarArea}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (isMenuOpen && event.key === "Escape") {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={headerBarStyles.headerBarMain}>
        <ScrollLink to="homeArea" href="#homeArea" aria-label="Accueil"
          smooth={!reducedMotion} offset={-250} duration={500}
          onClick={() => goToSection("homeArea")}
        >
          <Logo />
        </ScrollLink>

        <div className={headerBarStyles.themeSwitchContainerSmallDevices}>
          <ThemeButton />
        </div>

        <button
          ref={menuButton}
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
        {sections.map(({ id, label, offset }) => (
          <ScrollLink
            key={id}
            className={headerBarStyles.headerBarButton}
            to={id}
            href={`#${id}`}
            spy
            smooth={!reducedMotion}
            offset={offset}
            duration={500}
            onClick={() => goToSection(id)}
          >
            <span>{label}</span>
          </ScrollLink>
        ))}
        <Link
          href="/contact"
          className={headerBarStyles.headerBarButton}
          onClick={() => setIsMenuOpen(false)}
        >
          <span>Contact</span>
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
