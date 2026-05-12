import React, { createContext, useState } from "react";
import "./App.css";
import Title from "./components/Title";
import Content from "./components/Content";

export const ThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState(false);
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }} className={theme === true ? "dark" : "light"}>
        <Title />
        <Content />
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
