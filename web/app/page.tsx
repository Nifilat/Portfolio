import Contact from "./contact";
import { earlier, edutech, graph, links, projects } from "./content";
import { PayDemo, ExamDemo } from "./demos";
import Motion from "./motion";
import Name from "./name";
import Pile from "./pile";

export default function Home() {
  return (
    <>
      <Motion />
      <header className="bar">
        <a href="#top">Oluwanifemi</a>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <h1 aria-label="Oluwanifemi Latunde">
            <Name word="Oluwanifemi" className="first" />
            <Name word="Latunde" className="last" />
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/me.webp" width={1052} height={1700} alt="Oluwanifemi smiling with arms folded, in a black dress with lace sleeves" />
          <div className="intro">
            <p>Full-stack software engineer in Lagos. I build web apps, and the systems that keep them honest.</p>
            <div className="controls">
              <a className="button" href="#experience">See my work</a>
              <a className="button plain" href={links.cv} download>Download CV</a>
            </div>
          </div>
        </section>

        <section className="about band">
          <figure data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about.webp" width={1200} height={1350} alt="Oluwanifemi grinning in sunglasses and headphones, with a city behind" loading="lazy" />
          </figure>
          <div data-reveal>
            <h2>About me</h2>
            <p>I&apos;m a full-stack engineer. I use Go and Python on the backend, and React, Next.js and TypeScript on the frontend.</p>
            <p>I studied Food Technology at the University of Ibadan and taught myself to program along the way. I&apos;ve been building software for over three years, most recently in payments and online exams.</p>
          </div>
        </section>

        <section className="work" id="experience">
          <h2 className="title" data-reveal>Experience</h2>
          <article className="job pay band">
            <div data-reveal>
              <h2>Payments that only happen once</h2>
              <p className="meta">Graph Finance, Software Engineer<br />Aug 2025 – Present</p>
              <p>Graph gives businesses accounts, cards and payouts in several currencies. I work across the Go services, the customer dashboard and our internal tools.</p>
              <dl>
                {graph.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
              </dl>
            </div>
            <div data-reveal><PayDemo /></div>
          </article>
          <article className="job exam band">
            <div data-reveal>
              <h2>Exams that notice when you leave</h2>
              <p className="meta">Edutech (Vigilearn), Frontend Engineering Intern (Contract)<br />Feb 2026 – Present</p>
              <dl>
                {edutech.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
              </dl>
            </div>
            <div data-reveal><ExamDemo /></div>
          </article>
          <div className="earlier band">
            <h2 data-reveal>Before that</h2>
            <ul>
              {earlier.map((job) => (
                <li key={job.company} data-reveal>
                  <h3>{job.company}</h3>
                  <p>{job.text}</p>
                  <p className="meta">{job.role}<br />{job.dates}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="projects band" id="projects">
          <h2 data-reveal>Projects</h2>
          <div>
            {projects.map((project) => (
              <a href={project.href} key={project.name} target="_blank" rel="noreferrer" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="frame"><img src={project.image} alt={project.alt} loading="lazy" /></span>
                <h3>{project.name}</h3>
                <p>{project.text}</p>
              </a>
            ))}
            <a className="code" href="https://github.com/Nifilat/task-management-api" target="_blank" rel="noreferrer" data-reveal>
              <h3>Task Management API</h3>
              <p>A Go and PostgreSQL API with sign-in, roles and permissions, and tighter rate limits on login. The code is on GitHub.</p>
            </a>
          </div>
        </section>

        <section className="skills">
          <div className="band">
            <h2 data-reveal>What I work with</h2>
            <p data-reveal>Go on, throw them around.</p>
          </div>
          <Pile />
        </section>

        <section className="contact band" id="contact">
          <div data-reveal>
            <h2>Say hello</h2>
            <p>Hiring, building something, or just curious? I&apos;d like to hear about it.</p>
          </div>
          <Contact />
        </section>
      </main>
      <footer>
        <p>Oluwanifemi Latunde</p>
        <nav aria-label="Elsewhere">
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={`mailto:${links.email}`}>Email</a>
          <a href={links.cv} download>CV</a>
        </nav>
      </footer>
    </>
  );
}
