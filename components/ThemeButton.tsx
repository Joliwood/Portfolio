import { BsSun } from "react-icons/bs";
import { MdOutlineNightsStay } from "react-icons/md";

import { headerBarStyles } from "#styles";

import { toggleTheme } from "../utils/theme";

const ThemeButton = () => (
  <button
    type="button"
    className={headerBarStyles.themeButton}
    onClick={toggleTheme}
    aria-label="Changer le thème"
    title="Changer le thème"
  >
    <BsSun className={headerBarStyles.sunIcon} aria-hidden="true" />
    <MdOutlineNightsStay className={headerBarStyles.moonIcon} aria-hidden="true" />
  </button>
);

export default ThemeButton;
