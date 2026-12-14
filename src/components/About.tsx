import { useState } from "react";

const tabs = ["Presentation", "Apps", "Tools"] as const;

export default function About() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Presentation");

  return (
    <section id="about">
      <div className="flex gap-2 mb-4">
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </div>

      {active === "Presentation" && <p>Hey! I'm Zack, an Mexican 22 year old software engineer. I love building applications and tinker with tech stuff.
        I have interest on building my own things and creating new solutions.
        I like to learn new technologies and apply them to real-world problems.</p>}
      {active === "Apps" && <div>Apps</div>}
      {active === "Tools" && <div> Langs </div>}
      </section>
  );
}