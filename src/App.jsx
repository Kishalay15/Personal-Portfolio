import Navbar from "./components/Navbar";
import Pixel from "./components/Pixel";
import Sunset from "./components/Sunset";
import { icons } from "./assets/pixel";
import { activities, alsoUsing, education, email, experience, projects, resume, socials, stack } from "./data";

const Prompt = ({ children }) => (
  <span className="font-bold text-green"><span aria-hidden="true" className="text-orange">❯ </span>{children}</span>
);

// The heading shows a shell command; screen readers get the plain section name.
const Section = ({ id, label, command, children }) => (
  <section id={id} aria-label={label} className="border-t border-line py-12">
    <h2 aria-label={label} className="mb-6"><Prompt>{command}</Prompt></h2>
    {children}
  </section>
);

const external = { target: "_blank", rel: "noopener noreferrer" };

const App = () => (
  <>
    <Navbar />
    <main className="mx-auto max-w-4xl px-4">
      <section id="home" aria-label="Introduction" className="grid items-center gap-8 py-10 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div>
          <p className="mb-4"><Prompt>whoami</Prompt></p>
          <h1 className="text-[clamp(1.75rem,8vw,3rem)] leading-tight font-bold text-bright">
            Kishalay Lahiri<span className="cursor" aria-hidden="true" />
          </h1>
          <p className="mt-3">Full-stack developer · India</p>
          <p className="text-sm text-muted">PostgreSQL optimization &amp; backend architecture</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn" href="#projects">view projects</a>
            <a className="btn" href={resume} download="Kishalay_Lahiri_Resume.pdf">download resume</a>
          </div>
          <ul className="mt-4 flex flex-wrap">
            {socials.map(({ name, icon, href }) => (
              <li key={name}>
                <a href={href} aria-label={name} title={name} {...(href.startsWith("http") && external)} className="flex size-11 items-center justify-center hover:bg-line/30">
                  <Pixel art={icons[icon]} className="size-8" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Sunset />
      </section>

      <Section id="about" label="About" command="cat about.md">
        <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:justify-between">
          <p className="max-w-[60ch]">
            I&apos;m a B.Tech computer science student with a strong passion for web and backend development and expertise in Java.
            I&apos;m looking for opportunities to contribute to innovative projects and improve user experiences.
          </p>
          <img src="/photo.jpg" alt="Kishalay Lahiri" width="160" height="160" loading="lazy" className="size-40 shrink-0 border border-line object-cover" />
        </div>
      </Section>

      <Section id="experience" label="Experience" command="git log ~/experience">
        <ol className="space-y-8">
          {experience.map(({ role, org, when, points }) => (
            <li key={org}>
              <h3>{role} <span className="text-orange">@ {org}</span></h3>
              <p className="text-sm text-muted">{when}</p>
              <ul className="mt-2 max-w-[70ch] list-['-_'] space-y-1 pl-4">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" label="Projects" command="ls ~/projects">
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map(({ name, kind, text, tech, link }) => (
            <li key={name} className="border border-line p-4 md:first:col-span-2">
              <h3 className="text-lg text-orange">{name}</h3>
              <p className="text-sm text-muted">{kind}</p>
              <p className="mt-3 max-w-[70ch]">{text}</p>
              <p className="mt-3 text-sm text-green">{tech.join(", ")}</p>
              {link && <a href={link[1]} {...external} className="mt-2 inline-flex min-h-11 items-center">{link[0]}<span className="sr-only"> ({name})</span></a>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="stack" label="Stack" command="ls ~/stack">
        <dl className="space-y-5">
          {stack.map(([group, items]) => (
            <div key={group} className="grid gap-2 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm text-muted">{group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Pixel art={icons[item]} className="size-7" />{item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          <div className="grid gap-2 sm:grid-cols-[8rem_1fr]">
            <dt className="text-sm text-muted">also/</dt>
            <dd>{alsoUsing.join(", ")}</dd>
          </div>
        </dl>
      </Section>

      <Section id="education" label="Education" command="cat education.txt">
        <ul className="space-y-6">
          {education.map(({ title, place, when, score }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{place}</p>
              <p className="text-sm text-muted">{when}, {score}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="activities" label="Extra-curricular activities" command="ls ~/extra">
        <ul className="max-w-[70ch] list-['-_'] space-y-2 pl-4">
          {activities.map((activity) => <li key={activity}>{activity}</li>)}
        </ul>
      </Section>

      <Section id="contact" label="Contact" command="mail kishalay">
        <p><a href={`mailto:${email}`} className="inline-flex min-h-11 items-center break-all">{email}</a></p>
        <ul className="flex flex-wrap gap-x-6">
          {socials.filter((s) => s.href.startsWith("http")).map(({ name, href }) => (
            <li key={name}><a href={href} {...external} className="inline-flex min-h-11 items-center">{name}</a></li>
          ))}
        </ul>
      </Section>
    </main>
    <footer className="border-t border-line px-4 py-6 text-center text-sm text-muted">
      <Prompt /><span className="cursor" aria-hidden="true" />
      <p>© {new Date().getFullYear()} Kishalay Lahiri</p>
    </footer>
  </>
);

export default App;
