import type { ImageName } from "./picture";

export const links = {
  email: "oluwanifemi.latunde@gmail.com",
  github: "https://github.com/Nifilat",
  linkedin: "https://www.linkedin.com/in/latunde-oluwanifemi-/",
  cv: "/Oluwanifemi_Latunde_CV.pdf",
};

export const earlier = [
  { dates: "Nov 2024 – Jan 2025", role: "Software Developer (Contract)", company: "SpiCodeX", text: "Date booking, reels and comments for a social dating platform. Match confirmations went up 45%." },
  { dates: "Jun – Sep 2024", role: "Backend Developer, Intern", company: "HNG", text: "Automatic thumbnails for an AI video suite, which cut manual processing time by 80%." },
  { dates: "Jul 2023 – May 2024", role: "Frontend Developer", company: "FarstCart", text: "A responsive shopping MVP, built with designers and developers in several countries." },
  { dates: "Mar – May 2023", role: "Software Developer", company: "Co.Lab", text: "Two products with a team: Wabi Sabi and Festa." },
];

export const graph = [
  { name: "Cards", text: "Issuing for individuals and businesses, from identity checks to funding, freezing, refunds and closing." },
  { name: "Accounts and payouts", text: "Connecting banking partners so customers can receive and send dollars, naira, cedis and mobile money." },
  { name: "Webhooks", text: "Signed events with automatic retries, so customers' own systems know when money moves." },
  { name: "Dashboard and admin", text: "Payouts, transactions and statements for customers. Verification reviews and account freezes for staff." },
];

export const edutech = [
  { name: "Proctoring", text: "Records when a candidate leaves the tab, with a view for the institution to review." },
  { name: "Assessments", text: "Exam set-up, question banks and coding questions." },
  { name: "Certificates", text: "Design, issue and revoke them, with a public page where anyone can check one." },
  { name: "E-library", text: "A reader that saves each student's bookmarks and highlights." },
];

export const projects: { name: string; href: string; image: ImageName; alt: string; text: string }[] = [
  { name: "BookStack", href: "https://bookstack-cyan.vercel.app/", image: "bookstack", alt: "BookStack home page showing a row of mystery book covers", text: "Recommends books based on what you like to read. I built the React frontend and the Django API." },
  { name: "Celestial", href: "https://uptick-movie.vercel.app/", image: "celestial", alt: "Celestial home page showing a featured title above a row of posters", text: "Find films, series and anime, and save the ones you want to watch. Built with React." },
  { name: "Festa", href: "https://festa-frontend.vercel.app/", image: "festa", alt: "Festa event page on a phone beside the Festa logo", text: "Brings dance music events into one place. I built more than 20 features and cut mobile load time by 30%." },
  { name: "FarstCart", href: "https://farstcartapp.vercel.app/", image: "farstcart", alt: "FarstCart home page with the words Shop Easy, Shop Better", text: "Groceries from several stores in one delivery. I worked on the Next.js frontend with a team across countries." },
  { name: "Wabi Sabi", href: "https://wabi-sabi.vercel.app/", image: "wabisabi", alt: "Wabi Sabi app on a phone beside its tree logo", text: "A place to write down and share memories. Our team shipped it in three months." },
  { name: "Auth Wiki", href: "https://auth-wiki-team-1-project-iota.vercel.app/", image: "authwiki", alt: "Auth Wiki home page inviting developers to join the community", text: "A library of sign-in code that developers can view, download and add to. Built with a team." },
];

export const skills = ["Go", "Python", "TypeScript", "React", "Next.js", "Django", "FastAPI", "PostgreSQL", "MySQL", "MongoDB", "Redis", "RabbitMQ", "Docker"];
