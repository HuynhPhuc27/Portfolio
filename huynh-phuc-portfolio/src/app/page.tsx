import Navbar from "@/components/layout/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className = "pt-15">
        {["about", "skills", "projects", "research", "contact"].map((id) => (
          <section 
            key={id} 
            id={id} 
            className="flex h-screen items-center justify-center border-b border-border">
              <h2 className="font-display text-2xl capitalize text-foreground">
                {id} section
              </h2>
          </section>
        ))}
      </main>
    </>
  );
}
