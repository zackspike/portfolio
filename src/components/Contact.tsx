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
        <section id="contact">
            <h2>Contact</h2>
            <p>Feel free to reach out to me!</p>
            <address className="not-italic">
            <a href="mailto:zacks.herrera@gmail.com"><img src="/logos/mail.svg" alt=""/>zacks.herrera@gmail.com</a>
            
            <div>
                <span aria-hidden="true"> 📍 </span>
                <span>México </span>
                <span aria-hidden="true">⏰</span>
                {timeFormat.format(now)}
                <span> (UTC-6)</span>
                </div>
            <a href="https://github.com/zackspike" target="_blank" rel="noopener noreferrer">GitHub: Zackspike</a>
            </address>
                <h2>On my radar</h2>

                <ul>
                    <li>Design Systems</li>
                    <li>Internships</li>
                </ul>
                
                
        </section>
    )
}