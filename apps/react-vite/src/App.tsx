import { Heading } from "@nayhoo/ui/heading";
import { ThemeProvider } from "@nayhoo/ui/providers/theme-provider";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Heading>Nayhoo UI</Heading>
    </ThemeProvider>
  );
}

export default App;
