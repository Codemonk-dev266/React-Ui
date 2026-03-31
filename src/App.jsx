import Counter from "./components/counter";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Header from "./header";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#f8f9f8] text-[#1a302e]">
      <div>
        <Navbar />
        <Hero />
      </div>
      {/* <Header /> */}
      {/* <Counter /> */}
    </div>
  );
}
