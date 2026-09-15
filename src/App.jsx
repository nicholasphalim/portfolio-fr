import githubIcon from './assets/github.png'
import linkedinIcon from './assets/linkedin.svg'
import instagramIcon from './assets/ig.svg'
import gmailIcon from './assets/gmail.svg'
import fastAPIIcon from './assets/techstack/fastapi.png'
import flutterIcon from './assets/techstack/flutter.png'
import nextjsIcon from './assets/techstack/nextjs.png'
import supabaseIcon from './assets/techstack/supabase.webp'
import tailwindIcon from './assets/techstack/tailwind.webp'
import javaIcon from './assets/techstack/java.webp'
import nodejsIcon from './assets/techstack/nodejs.webp'
import Contact from "./components/Contact.jsx"
import ProjectCard from './components/ProjectCard.jsx'

function App() {

  return (
    <div className="font-mono flex z-10">
     <header className="lg:w-1/2 pt-22 pb-28 pl-40 pr-40 flex flex-col gap-7 h-screen lg:sticky lg:top-0 ">
        <div className="flex items-center gap-7 ">
          <div className="fade-in">
            <img src="/favicon.png" alt="Logo" className="w-20 h-20 rounded-full hover:animate-spin" ></img>
          </div>
          <h1 className="text-4xl font-extrabold text-[#727368] underline text-shadow-lg fade-in [animation-delay:100ms]">nicholas halim</h1>
        </div>
        <h2 className="text-2xl font-bold fade-in [animation-delay:150ms]">aspiring software engineer</h2>
        <h3 className="text-md fade-in [animation-delay:200ms] -mt-3">itb student with a deep interest in web development & software engineering.</h3>
        <div className="flex items-center gap-6 mt-auto ">
          <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={githubIcon} alt="Github" className="fade-in [animation-delay:400ms]"></Contact> 
          <Contact link="https://www.linkedin.com/in/nicholasphalim/" icon={linkedinIcon} alt="LinkedIn" className="fade-in [animation-delay:470ms]"></Contact> 
          <Contact link="https://www.instagram.com/nicholasphalim/" icon={instagramIcon} alt="Instagram" className="fade-in [animation-delay:540ms]"></Contact> 
          <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={gmailIcon} alt="Gmail" className="fade-in [animation-delay:610ms]"></Contact> 
        </div>
      </header>

      <main className="lg:w-1/2 flex flex-col gap-5 ">
        <section className="flex flex-col gap-8 text-md pt-22 pb-28 pr-35 fade-in [animation-delay:200ms]">
          <h3 className="font-bold text-lg">hello, world <span className='animate-pulse'>👋</span>! </h3>
          <p>i'm <b>nicholas</b>, an itb student trying to navigate through the world of programming and development. </p>
          <p><b>outside of coding</b>, i enjoy photography, videography, music, playing guitar, watching movies, and going to the gym occasionally.</p>
          <p>my <b>favorite artists</b> are dijon, mk.gee, lany, john mayer, olivia dean, the 1975, and many more. <b>some of the films i like</b> are her (2013), back to the future (1985), sinners (2025), and the batman (2022).</p>
          <p><b>you'll also find me playing sports</b>, specifically racket sports such as badminton, tennis, padel, and pickleball.</p>
          <p>other than that, i enjoy playing some video games, like red dead redemption 2 and brawlhalla.</p>
        </section>

        <section className="flex flex-col gap-7 pb-14 pr-10 fade-in [animation-delay:320ms]">
          <ProjectCard 
            projectName="drowzydiary" 
            projectDesc="a private, voice-first sleep diary and wind-down companion. with evening logging and morning check-ins, complete with weekly observations."
            githubLink="https://github.com/fahdmz/DrowzyDiary"
            logo1={flutterIcon} 
            logo2={fastAPIIcon}
            logo3={tailwindIcon}>
          </ProjectCard>
          <ProjectCard projectName="transum dashboard" 
            projectDesc="a full stack, real-time iot dashboard for bus & bus stop passenger counting."
            githubLink="https://github.com/nicholasphalim/Transum-Dashboard"
            logo1={nextjsIcon} 
            logo2={tailwindIcon}
            logo3={supabaseIcon}>
          </ProjectCard>
          <ProjectCard projectName="nimonscooked" 
            projectDesc="a java-based 'overcooked clone' built with SOLID principles and design patterns, features interactive cooking mechanics and a time-based kitchen simulation."
            githubLink="https://github.com/nicholasphalim/Tubes-OOP-K02-A"
            logo1={javaIcon}>
          </ProjectCard>
          <ProjectCard projectName="ganffest 25 web" 
            projectDesc="developed the front end of the ganesha film festival website. the website serves as an information hub and a platform for participants to submit their short films."
            githubLink="https://ganeshafilmfestival.id/"
            logo1={nextjsIcon}
            logo2={tailwindIcon}
            logo3={nodejsIcon}>
          </ProjectCard>
        </section>
      </main>
    </div>
  )
}

export default App
