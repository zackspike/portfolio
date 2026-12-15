import { useState } from "react";
import Button from "./Button";
import { apps } from "../data/apps";
import { tools } from "../data/tools";
import { libs, frameworks } from "../data/libs_and_frameworks";
import { languages } from "../data/languages";
import { databases } from "../data/databases";

const sections = {
  Apps: apps,
  Tools: tools,
  Libs: libs,
  Frameworks: frameworks,
  Languages: languages,
  Databases: databases,
}

type Section = keyof typeof sections;
type Tab = "Presentation" | Section;

const tabs: Tab[] = ["Presentation", ...(Object.keys(sections) as Section[])];

export default function About() {
  const [active, setActive] = useState<Tab>("Presentation");
  
  return (
    <section id="about">
      {/* (D) Tabs */}
      <div className="flex gap-2 mb-4">
        {tabs.map((t) => (
          <Button key={t} active={active === t} aria-current="page" aria-pressed={active === t} onClick={() => setActive(t)}>
            {t}
          </Button>
        ))}
      </div>
      
      {/* (E) Content */}
      {active === "Presentation" ? (
        <p>Hey! I'm Zack, a Mexican 22 year old software engineer. I love building applications and tinkering with tech stuff.
        I have interest in building my own things and creating new solutions.
        I like to learn new technologies and apply them to real-world problems.</p>) : (
          <ul className="flex md:items-center items-center gap-6">
            {sections[active].map((item) => (
              <li key={item.name} className="flex flex-col items-center gap-2">
                <img src={item.image} alt="" className="w-16 h-16" width="64" height="64" />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
  );
}