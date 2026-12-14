export default function Contact() {
    return (
        <section id="contact">
            <a href="mailto:zacks.herrera@gmail.com">zacks.herrera@gmail.com</a>
            
            <div>{new Intl.DateTimeFormat('en-US', {
                timeZone: 'America/Mexico_City',
                hour: '2-digit', minute: '2-digit'
            }).format(new Date())}</div>
            <div>On my radar</div>
            <ul>
                <li>Design Systems</li>
                <li>Internships Experiences</li>
            </ul>
        </section>
    )
}