import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  UsersRound,
  X,
} from 'lucide-react';

const navItems = ['About', 'Skills', 'Projects', 'Education', 'Experience', 'Contact'];

const techStack = ['JavaScript', 'Node.js', 'React.js', 'Python', 'MySQL', 'TypeScript', 'Laravel', 'GitHub'];

const stats = [
  '5+ Projects Completed',
  'Full-Stack Development Experience',
  'Team Collaboration Experience',
  'Problem Solving Skills',
];

const skillGroups = [
  {
    title: 'Frontend Skills',
    icon: Code2,
    skills: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript', 'React.js', 'SASS'],
  },
  {
    title: 'Backend Skills',
    icon: Layers3,
    skills: ['Node.js', 'PHP', 'Laravel', 'Python (Flask)', 'REST API'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    title: 'Programming Concepts',
    icon: Sparkles,
    skills: ['OOP with TypeScript', 'MVC Architecture', 'Backend Process Flow', 'API Integration'],
  },
  {
    title: 'Development Tools',
    icon: BriefcaseBusiness,
    skills: ['Git', 'GitHub', 'Postman', 'Jira', 'Figma', 'Canva', 'Draw.io', 'Vercel', 'Netlify', 'AWS (basic)'],
  },
  {
    title: 'AI Tools',
    icon: CheckCircle2,
    skills: ['ChatGPT', 'Grok', 'Gemini', 'Codex', 'Skywork'],
  },
];

const projects = [
  {
    title: 'Nissaet Internship Platform',
    role: 'Developer',
    description:
      'A full-stack internship platform connecting students with companies for internship opportunities. Developed communication and application workflows to improve usability and efficiency.',
    tech: ['Node.js', 'React.js', 'MySQL', 'Redis', 'Postman'],
    features: ['Internship application system', 'Student-company communication', 'Authentication', 'User dashboard'],
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    github: 'https://github.com/SOPHATSIENG/Nissaet__FInd__Internship.git',
    image: '/Nissaet Internship Platform.png',
  },
  {
    title: 'Student Performance Tracking System',
    role: 'Full-Stack Developer',
    description:
      'A system for monitoring student performance where teachers can input results and visualize student progress using meaningful data.',
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    features: ['Student score tracking', 'Performance graphs', 'Data visualization', 'Teacher dashboard'],
    gradient: 'from-cyan-500 via-teal-500 to-emerald-500',
    github: 'https://github.com/HutSreypov/Analyse_Student_Performance.git',
    image: '/Student Performance Tracking System.png',
  },
  {
    title: 'Task Management System',
    role: 'Developer',
    description: 'A task management application for creating, updating, and tracking tasks efficiently.',
    tech: ['JavaScript', 'HTML', 'CSS', 'GitHub', 'Jira'],
    features: ['Task creation', 'Smart filtering', 'Task tracking', 'Team collaboration'],
    gradient: 'from-slate-700 via-blue-700 to-sky-500',
    image: '/Task Management System.png',
    liveDemo: 'https://b8taskmanagement.vercel.app/',
  },
  {
    title: 'Education Website',
    role: 'Developer',
    description: 'A responsive education platform designed with a clean user experience and responsive interface.',
    tech: ['HTML', 'CSS', 'SASS', 'Figma'],
    features: ['Responsive design', 'UX/UI design', 'Clean layout', 'Mobile-friendly'],
    gradient: 'from-indigo-500 via-violet-500 to-fuchsia-500',
    image: '/Education Website.png',
    liveDemo: 'https://education-project-ten.vercel.app/',
  },
  {
    title: 'Pets Selling App',
    role: 'UI/UX Designer',
    description: 'A mobile app prototype connecting pet sellers and buyers.',
    tech: ['Figma'],
    features: ['Pet listings', 'Search functionality', 'User interaction design'],
    gradient: 'from-rose-500 via-orange-500 to-amber-400',
    image: '/Pets Selling App.png',
  },
  {
    title: 'Bakery Website',
    role: 'Developer',
    description: 'A responsive bakery website showcasing products and services with an attractive design and user-friendly interface.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Product showcase', 'Responsive design', 'Contact form', 'Modern UI'],
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    github: 'https://github.com/HutSreypov/Git_HTML_Project',
    image: '/Bakery Website .png',
    liveDemo: 'https://git-html-project.vercel.app/',
  },
  {
    title: 'PNC Website',
    role: 'Developer',
    description: 'A website for Passerelles Numeriques Cambodia showcasing their mission, programs, and impact in digital education.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Responsive design', 'Informational pages', 'Contact section', 'Modern layout'],
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
    github: 'https://github.com/HutSreypov/project_web.git',
    liveDemo: 'https://project-web-lime.vercel.app/',
    image: '/PNC Website.png',
  },
];

const education = [
  {
    title: 'Passerelles Numeriques Cambodia (PNC)',
    meta: 'Major: Web Programming | Associate Degree',
    date: '2025 - Present',
  },
  {
    title: 'Hun Sen Kampong Leng High School',
    meta: 'Bac II',
    date: '2021 - 2024',
  },
];

const experiences = [
  'Full Stack Developer Workshop',
  'DevSecOps Engineer Workshop',
  'Database Workshop',
  'UX/UI Design Workshop',
  'Public Speaking Workshop',
  'Debate Competition',
  'Digital Government Events & Workshops',
];

const softSkills = [
  'Teamwork',
  'Leadership',
  'Communication',
  'Problem Solving',
  'Adaptability',
  'Time Management',
  'Collaboration',
  'Attention to Detail',
];

const profileImage = '/profile-photo.png';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const fullText = 'Web Developer Intern | Junior Full-Stack Developer';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const repeatedTechStack = useMemo(() => [...techStack, ...techStack], []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-mist text-slate-900 transition-colors duration-500 dark:bg-ink dark:text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-gradient-to-r from-white/90 via-white/80 to-white/90 backdrop-blur-xl shadow-lg dark:border-white/10 dark:from-ink/95 dark:via-ink/90 dark:to-ink/95">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-3" aria-label="Go to home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 font-bold text-white shadow-glow">
              SH
            </span>
            <span className="text-left">
              <span className="block text-sm font800 font-extrabold tracking-wide">Sreypov Hut</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">Junior Full-Stack Developer</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-800 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:-translate-y-0.5 dark:text-slate-200 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/25"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 dark:border-white/10 dark:bg-white/10 dark:text-white"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white lg:hidden dark:border-white/10 dark:bg-white/10"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-soft lg:hidden dark:border-white/10 dark:bg-navy">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/10"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="hero" className="relative min-h-screen px-4 pt-28 sm:px-6 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(20,184,166,0.16),transparent_30%)]" />
          <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="reveal">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm dark:border-blue-400/20 dark:bg-white/10 dark:text-blue-200">
                <Sparkles size={16} />
                Available for internship and junior developer opportunities
              </div>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
                Sreypov Hut
              </h1>
              <p className="mt-4 text-xl font-semibold text-blue-700 sm:text-2xl dark:text-blue-200">
                {typedText}
                <span className="ml-1 inline-block w-0.5 h-6 bg-blue-700 dark:bg-blue-200 cursor-blink" />
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Second-year Web Programming student at Passerelles Numeriques Cambodia (PNC), passionate about
                building user-centered web applications and solving real-world problems through technology.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollTo('Projects')} className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white shadow-glow transition hover:-translate-y-1 hover:bg-blue-700">
                  View Projects <ChevronRight className="transition group-hover:translate-x-1" size={18} />
                </button>
                <a href="/Sreypov-Hut-CV.pdf" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-bold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-blue-500 dark:border-white/10 dark:bg-white/10 dark:text-white">
                  <Download size={18} /> Download CV
                </a>
                <button onClick={() => scrollTo('Contact')} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-slate-700 transition hover:-translate-y-1 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-white/10">
                  Contact Me <Mail size={18} />
                </button>
              </div>
            </div>

            <div className="reveal relative mx-auto w-full max-w-lg float-animation">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/30 via-blue-400/20 to-indigo-400/30 blur-3xl dark:from-blue-500/25 dark:to-purple-500/20" />
              <div className="absolute -right-6 top-10 hidden h-24 w-24 rounded-full border border-blue-200/70 bg-white/60 backdrop-blur-md sm:block dark:border-white/10 dark:bg-white/10" />
              <div className="glass relative overflow-hidden rounded-full p-6 shadow-glow bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-white/5">
                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
                <div className="relative aspect-square overflow-hidden rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-inner">
                  <ProfilePortrait />

                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl pb-8">
            <div className="glass reveal overflow-hidden rounded-2xl py-4 shadow-soft">
              <div className="flex w-max animate-marquee gap-3 px-3">
                {repeatedTechStack.map((tech, index) => (
                  <span key={`${tech}-${index}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="About Me" title="A motivated developer building practical web solutions.">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="reveal rounded-3xl bg-white p-8 shadow-soft dark:bg-white/5">
              <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                I am a second-year Web Programming student at Passerelles Numeriques Cambodia (PNC), currently
                pursuing an associate degree. I am passionate about web development and creating useful applications
                that support real users and real teams.
              </p>
              <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
                My interests cover both frontend and backend development, especially real-world system development,
                teamwork, and clean user experiences. I am a fast learner, responsible, collaborative, and highly
                motivated to keep improving.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat} className="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-white/5">
                  <CheckCircle2 className="mb-5 text-blue-600 dark:text-blue-300" />
                  <h3 className="text-lg font-extrabold">{stat}</h3>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Technical Skills" title="Tools and technologies for modern full-stack work.">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map(({ title, icon: Icon, skills }) => (
              <div key={title} className="reveal group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:border-blue-300 hover:shadow-glow dark:border-white/10 dark:bg-white/5">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white dark:bg-white/10 dark:text-blue-200">
                    <Icon size={21} />
                  </span>
                  <h3 className="text-xl font-extrabold">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Featured Projects" title="Selected work with clear outcomes and practical features.">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="reveal overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-2 hover:shadow-glow dark:border-white/10 dark:bg-white/5">
                {project.image ? (
                  <div className="relative h-48">
                    <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/18 px-3 py-1 text-sm font-bold backdrop-blur">{project.role}</span>
                        <ArrowUpRight />
                      </div>
                      <h3 className="mt-2 max-w-sm text-2xl font-extrabold">{project.title}</h3>
                    </div>
                  </div>
                ) : (
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} p-6 text-white`}>
                    <div className="flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/18 px-3 py-1 text-sm font-bold backdrop-blur">{project.role}</span>
                        <ArrowUpRight />
                      </div>
                      <h3 className="max-w-sm text-2xl font-extrabold">{project.title}</h3>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <p className="leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <span key={feature} className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                        <CheckCircle2 size={16} className="text-blue-600" /> {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex gap-3">
                    <a href={project.github || "https://www.figma.com/design/kdj6HOQuVhCGpPV6rAUP4c/Team-Project?node-id=31-52&t=V68qnBL3Nz9S4WsQ-1"} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-bold transition hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:hover:text-blue-200">
                      <Github size={17} /> Repository
                    </a>
                    <a href={project.liveDemo || "#"} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700 dark:bg-white dark:text-slate-950">
                      <ExternalLink size={17} /> Live Demo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education" title="Academic foundation in web programming.">
          <Timeline items={education} icon={GraduationCap} />
        </Section>

        <Section id="experience" eyebrow="Workshops & Experiences" title="Learning through technical practice, teamwork, and communication.">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <Timeline items={experiences.map((title) => ({ title, meta: 'Workshop and practical learning experience', date: 'Experience' }))} icon={BriefcaseBusiness} />
            <div className="reveal rounded-3xl bg-slate-950 p-8 text-white shadow-glow dark:bg-white/5">
              <h3 className="text-2xl font-extrabold">Highlighted Strengths</h3>
              <div className="mt-6 grid gap-3">
                {['Leadership', 'Critical Thinking', 'Communication Skills', 'Public Speaking'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                    <UsersRound className="text-blue-300" size={20} />
                    <span className="font-bold">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="soft skills" eyebrow="Soft Skills" title="Professional habits that support good development work.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {softSkills.map((skill) => (
              <div key={skill} className="reveal rounded-2xl border border-slate-200 bg-white p-6 text-center font-extrabold shadow-sm transition hover:-translate-y-2 hover:border-blue-300 hover:shadow-glow dark:border-white/10 dark:bg-white/5">
                {skill}
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let’s connect and build something useful.">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="reveal rounded-3xl bg-slate-950 p-8 text-white shadow-glow dark:bg-white/5">
              <h3 className="text-2xl font-extrabold">Contact Information</h3>
              <div className="mt-7 space-y-4">
                <ContactItem icon={Mail} label="Email" value="sreypov.hut@student.passerellesnumeriques.org" href="mailto:sreypov.hut@student.passerellesnumeriques.org" />
                <ContactItem icon={Phone} label="Phone" value="060391342" href="tel:060391342" />
                <ContactItem icon={MapPin} label="Location" value="Phnom Penh, Cambodia" />
                <ContactItem icon={Linkedin} label="LinkedIn" value="linkedin.com/in/sreypov-hut" href="https://www.linkedin.com/" />
                <ContactItem icon={Github} label="GitHub" value="github.com/sreypovhut" href="https://github.com/" />
                <ContactItem icon={ExternalLink} label="Portfolio" value="sreypovhut.dev" href="#" />
              </div>
            </div>

            <form className="reveal rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="your.email@example.com" />
              </div>
              <label className="mt-5 block">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Message</span>
                <textarea rows="6" placeholder="Write your message..." className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-white/10 dark:focus:ring-blue-500/20" />
              </label>
              <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-extrabold text-white shadow-glow transition hover:-translate-y-1 hover:bg-blue-700 sm:w-auto">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </Section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 dark:border-white/10 dark:bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="font-semibold text-slate-600 dark:text-slate-300">"Keep learning, keep building, and never stop improving."</p>
          <div className="flex justify-center gap-3">
            <SocialIcon icon={Github} href="https://github.com/" label="GitHub" />
            <SocialIcon icon={Linkedin} href="https://www.linkedin.com/" label="LinkedIn" />
            <SocialIcon icon={Mail} href="mailto:sreypov.hut@student.passerellesnumeriques.org" label="Email" />
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProfilePortrait() {
  const [imageReady, setImageReady] = useState(true);

  if (!imageReady) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 p-8 text-center dark:from-slate-800 dark:via-slate-900 dark:to-blue-950">
        <div className="grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 text-4xl font-extrabold text-white shadow-glow">
          SH
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-blue-700 dark:text-blue-200">
          Add profile-photo.jpg
        </p>
      </div>
    );
  }

  return (
    <img
      src={profileImage}
      alt="Sreypov Hut professional portrait"
      className="h-full w-full object-cover rounded-full"
      onError={() => setImageReady(false)}
    />
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">{eyebrow}</p>
          <h2 className="text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Timeline({ items, icon: Icon }) {
  return (
    <div className="relative space-y-5">
      <div className="absolute bottom-6 left-6 top-6 w-px bg-blue-200 dark:bg-white/10" />
      {items.map((item) => (
        <div key={`${item.title}-${item.date}`} className="reveal relative flex gap-5">
          <span className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-600 text-white shadow-glow">
            <Icon size={20} />
          </span>
          <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-bold text-blue-700 dark:text-blue-300">{item.date}</p>
            <h3 className="mt-2 text-xl font-extrabold">{item.title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{item.meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Field({ label, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{label}</span>
      <input type={type} placeholder={placeholder} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-white/10 dark:focus:ring-blue-500/20" />
    </label>
  );
}

function ContactItem({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-blue-200">
        <Icon size={19} />
      </span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-300">{label}</span>
        <span className="block break-all font-semibold">{value}</span>
      </span>
    </div>
  );

  return href ? <a href={href}>{content}</a> : content;
}

function SocialIcon({ icon: Icon, href, label }) {
  return (
    <a href={href} aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:-translate-y-1 hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-white/10 dark:text-white">
      <Icon size={19} />
    </a>
  );
}

export default App;
