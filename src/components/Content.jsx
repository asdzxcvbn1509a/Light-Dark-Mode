import React, { useContext } from "react";
import { ThemeContext } from "../App";

const Content = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <main className={theme === true ? "dark" : "light"}>
      <div>
        <h1>Sachapol Phonphithak</h1>
        <p>DarkMode Workshop</p>
      </div>
    </main>
  );
};

export default Content;
