import Header from "./Components/Header/Header";
import ShortInfo from "./Components/ShortInfo/ShortInfo";
import Footer from "./Components/Footer/Footer";
import Experience from "./Components/exp/Experience";

function App() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-8">
      <Header />
      <ShortInfo />
      <Experience />
      <Footer />
    </main>
  );
}

export default App;