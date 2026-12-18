import Header from "./components/header/header.jsx";
import Main from "./components/main/mainPart.jsx";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext.jsx";

function Page() {
  const { language } = useLanguage();

  return (
    <div key={language} className="language-fade">
      <Header />
      <Main />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
export default App;
