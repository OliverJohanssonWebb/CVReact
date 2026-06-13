import Header from "./Components/Header/Header";
import ShortInfo from "./Components/ShortInfo/ShortInfo";
import Footer from "./Components/Footer/Footer";
import Experience from "./Components/exp/Experience";
import Home from "./Components/Home/Home";  

function App() {
  return (
    <main className="min-h-screen bg-[#CCE6FF]">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <Header />
        <Home />
        <ShortInfo />
        <Experience />
        <Footer />
      </div>
    </main>
  );
}

export default App;
