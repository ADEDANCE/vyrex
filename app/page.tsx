import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import type { Metadata } from "next";

import About from "./sections/About";
import Faq from "./sections/Faq";
import Hero from "./sections/Hero";
import Price from "./sections/Price";
import StartLearning from "./sections/StartLearning";
import Testimony from "./sections/Testimony";


export const metadata: Metadata = {
  title: "Learn Mobile Video Editing Online",
  description:
    "Start learning mobile video editing with VYREX. Explore practical courses, improve your editing skills, and learn at your own pace with flexible payment options.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center  bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <About />
      <Price />
      {/* <Testimony /> */}
      <Faq />

      <StartLearning />
    </div>
  );
}
