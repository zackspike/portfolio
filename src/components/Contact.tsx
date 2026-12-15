export default function Contact() {
    return (
        <section id="contact">
            <a href="mailto:zacks.herrera@gmail.com"><svg src="public/logos/mail.svg" alt="Email" />zacks.herrera@gmail.com</a>
            
            <div>
                <span> 📍 </span>
                <span>MX </span>
                <span>⏰</span>{new Intl.DateTimeFormat('en-US', {
                timeZone: 'America/Mexico_City',
                hour: '2-digit', minute: '2-digit'
            }).format(new Date())}</div>
            
                <h2>On my radar</h2>
            <address className="not-italic">
                <ul>
                    <li>Design Systems</li>
                    <li>Internships</li>
                </ul>
                

                <a href="https://github.com/zackspike" target="_blank" rel="noopener noreferrer">GitHub: Zackspike</a>
            </address>
        </section>
    )
}