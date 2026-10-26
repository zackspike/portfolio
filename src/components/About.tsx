import { useState } from "react";

const tabs = ["Presentación", "Apps", "Tools"] as const;

export default function About() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Presentación");

  return (
    <section id="about">
      <nav>
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </nav>

      {active === "Presentación" && <p>...</p>}
      {active === "Apps" && <p>...</p>}
      {active === "Tools" && <p>...</p>}
      </section>
  );
}