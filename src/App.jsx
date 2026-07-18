import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Journal from "./components/Journal";
import Meditation from "./components/Meditation";
import Serenity from "./components/Serenity";
import Support from "./components/Support";
import MeditationClock from "./components/MeditationClock/MeditationClock";

export default function App() {
  const [loading, setLoading] = useState(true);

  // if (loading) {
  //   return (
  //     <LoadingScreen onComplete={() => setLoading(false)} />
  //   );
  // }

  return (
    <>
      <Navbar />
      <Hero/>
      <Serenity/>
      <Journal/>
      <Support/>
      <MeditationClock/>
      {/* <Meditation/> */}
      <Footer/>
      
    </>
  );
}