export default function Home() {
  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "auto",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        lineHeight: "1.6",
      }}
    >
      <h1>Avinaash A</h1>
      <p style={{ color: "gray" }}>
        Aspiring Full Stack / Software Engineer
      </p>

      <hr />

      <section>
        <h2>About</h2>
        <p>
          ECE undergraduate with hands-on experience in full-stack development
          using Next.js, Node.js, and MongoDB. Passionate about building scalable
          and practical web applications.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>Next.js</li>
          <li>Node.js</li>
          <li>MongoDB Atlas</li>
          <li>GitHub</li>
          <li>EasyEDA</li>
          <li>VS Code</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>

        <h3>Learning Management System (LMS)</h3>
        <p>
          Full-stack LMS with authentication, course management, enrollment, and
          progress tracking.
        </p>

        <h3>Lightweight KYC for Bharat</h3>
        <p>
          Secure KYC system with DigiLocker integration, JWT-based authentication,
          and offline-first workflows.
        </p>

        <h3>Movie Ticket Booking Platform</h3>
        <p>
          Scalable booking platform with authentication, real-time seat selection,
          and provider portal.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:avinaashadeesh@gmail.com">
            avinaashadeesh@gmail.com
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/AVINAASH-2"
            target="_blank"
          >
            github.com/AVINAASH-2
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://linkedin.com/in/avinaash-a-01a9382a0"
            target="_blank"
          >
            linkedin.com/in/avinaash-a-01a9382a0
          </a>
        </p>
      </section>
    </main>
  );
}
