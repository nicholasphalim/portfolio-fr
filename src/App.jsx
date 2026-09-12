import githubIcon from './assets/github.png'
import linkedinIcon from './assets/linkedin.svg'
import instagramIcon from './assets/ig.svg'
import gmailIcon from './assets/gmail.svg'
import Contact from "./components/Contact.jsx"
import ProjectCard from './components/ProjectCard.jsx'

function App() {

  return (
    <div className="font-mono flex">
      <header className="lg:w-1/2 pt-25 pb-28 pl-49 pr-20 flex flex-col gap-7 h-screen lg:sticky lg:top-0">
        <div className="flex items-center gap-7">
          <img src="/favicon.png" alt="Logo" className="w-20 h-20 rounded-full"></img>
          <h1 className="text-4xl font-extrabold text-[#727368] underline text-shadow-lg">nicholas halim</h1>
        </div>
        <h2 className="text-2xl font-bold">aspiring software engineer</h2>
        <h3 className="text-md">itb student with a deep interest in web development & software engineering.</h3>
        <div className="flex items-center gap-6 mt-auto">
          <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={githubIcon} alt="Github"></Contact> 
          <Contact link="https://www.linkedin.com/in/nicholasphalim/" icon={linkedinIcon} alt="LinkedIn"></Contact> 
          <Contact link="https://www.instagram.com/nicholasphalim/" icon={instagramIcon} alt="Instagram"></Contact> 
          <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={gmailIcon} alt="Gmail"></Contact> 
        </div>
      </header>

      <main className="lg:w-1/2 flex flex-col gap-20">
        <section className="flex flex-col gap-8 text-md pt-25 pb-28 pr-49 pl-13">
          <h3 className="font-bold text-lg">hello, world 👋! </h3>
          <p>i'm nicholas, an itb student trying to navigate through the world of programming and development. </p>
          <p>outside of coding, i enjoy photography, videography, music, playing guitar, watching movies, and going to the gym occasionally.</p>
          <p>my favorite artists are dijon, mk.gee, lany, john mayer, olivia dean, the 1975, and many more. some of the films i like are her (2013), back to the future (1985), sinners (2025), and the batman (2022).</p>
          <p>you'll also find me playing sports, specifically racket sports such as badminton, tennis, padel, and pickleball.</p>
          <p>other than that, i enjoy playing some video games, like red dead redemption 2 and brawlhalla.</p>
        </section>

        <section className="flex flex-col gap-3 pt-12 pb-14 pr-25 pl-6">
          <ProjectCard 
            projectName="drowzydiary" 
            projectDesc="a private, voice-first sleep diary and wind-down companion. with evening logging and morning check-ins, complete with weekly observations."
            techStack="flutter, fastapi, supabase">
          </ProjectCard>
          <ProjectCard projectName="transum dashboard" 
            projectDesc="a full stack, real-time iot dashboard for bus & bus stop passenger counting."
            techStack="next.js, tailwindcss, supabase">
          </ProjectCard>
          <ProjectCard projectName="" 
            projectDesc="a full stack, real-time iot dashboard for bus & bus stop passenger counting."
            techStack="next.js, tailwindcss, supabase">
          </ProjectCard>
        </section>
      </main>
    </div>
  )
}

export default App
