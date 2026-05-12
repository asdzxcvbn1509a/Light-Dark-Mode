import React, { useState, useContext } from "react";
import Switch from "react-switch";
import { ThemeContext } from "../App";

const Title = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <header className={theme === true ? "dark" : "light"}>
      <span>Mode [{theme === false ? " Light" : " Dark"}]</span>
      <Switch
        onChange={() => setTheme(!theme)}
        checked={theme}
        onColor="#ffa500"
        offColor="#4a4a4a"
        onHandleColor="#ffffff"
        offHandleColor="#ffffff"
        height={24}
        width={50}
      />
    </header>
  );
};

export default Title;
