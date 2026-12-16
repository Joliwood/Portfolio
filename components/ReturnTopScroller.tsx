import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";

import useReducedMotion from "./useReducedMotion";
import { headerBarStyles } from "#styles";
import { TopAngle } from "#svg";

const ReturnTopScroller = () => {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 200);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <ScrollLink
      to="homeArea"
      href="#homeArea"
      aria-label="Retour en haut de page"
      className={headerBarStyles.returnTopScrollContainer}
      smooth={!reducedMotion}
      offset={-250}
      duration={500}
      onClick={() => document.getElementById("contenu")?.focus({ preventScroll: true })}
    >
      <TopAngle />
    </ScrollLink>
  );
};

export default ReturnTopScroller;
