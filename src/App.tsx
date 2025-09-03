import React from "react";
import { App as AppComponent } from "./components/App";
import { HistoryProvider } from "./contexts/HistoryContext";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <HistoryProvider>
        <AppComponent />
      </HistoryProvider>
    </ThemeProvider>
  );
}

export default App;
