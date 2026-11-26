//import Hooks react
import { createRoot } from "react-dom/client";

//import Styling CSS main
import "./index.css";

//import i18n
import "./i18n/index.js";

//import Components
import App from "./App.jsx";

//import ContextProjectsDataProvider
import ContextProjectsDataProvider from "./context/ContextProjectsDataProvider.jsx";
import ContextDarkModeProvider from "./context/ContextDarkModeProvider.jsx";

createRoot(document.getElementById("root")).render(
  <ContextProjectsDataProvider>
    <ContextDarkModeProvider>
      <App />
    </ContextDarkModeProvider>
  </ContextProjectsDataProvider>,
);
