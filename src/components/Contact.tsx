import { interests } from "../data/interests";
import { useState, useEffect } from "react";

const timeFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Mexico_City",
    hour: "2-digit",
    minute: "2-digit",
});

export default function Contact() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 30_000);
        return () => clearInterval(id);
    }, []);

    return (
        <section id="contact" className="flex flex-col gap-4">
            <h2 className="font-pixel text-lg">Contact</h2>
            <p>Feel free to reach out to me!</p>
            <address className="pixel-box p-4 not-italic flex flex-col gap-2">
                <a href="mailto:zacks.herrera@gmail.com" self-start className="inline-flex items-center gap-2 hover:underline focus-visible:outline-2"><img src="/logos/mail.svg" className="size-6" alt=""/>zacks.herrera@gmail.com</a>
                <div>
                    <span aria-hidden="true"> 📍 </span>
                    <span>México </span>
                    <span aria-hidden="true">⏰</span>
                    {timeFormat.format(now)}
                    <span> (UTC-6)</span>
                </div>
                <a href="https://github.com/zackspike" self-start className="inline-flex items-center gap-2 hover:underline focus-visible:outline-2" target="_blank" rel="noopener noreferrer">
                    <img src="/logos/github.svg" className="size-6" alt=""/>GitHub: zackspike<span className="sr-only">{" "}(opens in a new tab)</span></a>
            </address>
            <h2 className="font-pixel text-lg">On my radar</h2>

            <ul aria-label="Interest tags" className="flex gap-2 flex-wrap">
                {interests.map((interest) => (
                    <li key={interest.name} className="font-silkscreen bg-ivory border-2 border-shadow-gray text-shadow-gray px-2 py-1 text-xs">
                        {interest.name}
                    </li>
                ))}
            </ul>
        </section>
    )
}