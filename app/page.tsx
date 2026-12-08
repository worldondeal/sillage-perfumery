import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Collection from "@/components/Collection";
import Notes from "@/components/Notes";
import Craft from "@/components/Craft";
import Press from "@/components/Press";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Collection />
        <Notes />
        <Craft />
        <Press />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
