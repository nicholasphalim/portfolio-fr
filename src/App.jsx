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
import reactIcon from './assets/techstack/react.webp'
import Contact from "./components/Contact.jsx"
import ProjectCard from './components/ProjectCard.jsx'
import fieldPilotHero from './assets/projects/fieldpilot/hero.png'
import fieldPilotHome from './assets/projects/fieldpilot/home.png'
import kosmosPemilik from './assets/projects/kosmos/pemilik.png'
import kosmosPenghuni from './assets/projects/kosmos/penghuni.png'
import nimonsMenu from './assets/projects/nimonscooked/menu.png'
import nimonsTutorial from './assets/projects/nimonscooked/howtoplay.png'
import nimonsPlay from './assets/projects/nimonscooked/play.png'

function App() {

  return (
    <div className="font-mono flex z-10">
     <header className="lg:w-1/2 pt-22 pb-28 pl-40 pr-40 flex flex-col gap-7 h-screen lg:sticky lg:top-0 ">
        <div className="flex items-center gap-7 ">
          <div className="fade-in shrink-0 w-[16vh] aspect-square ">
            <img src="../public/selfPhoto.jpeg" alt="Self photo" className="rounded-full hover:animate-spin" ></img>
          </div>
          <h1 className="text-4xl font-bold text-[#727368] underline text-shadow-lg/26 text-shadow-signature fade-in [animation-delay:100ms] leading-snug ">nicholas halim</h1>
        </div>
        <h2 className="text-2xl font-bold fade-in [animation-delay:150ms]">aspiring software engineer</h2>
        <h3 className="text-md fade-in [animation-delay:200ms] -mt-3">itb student with a deep interest in web development & software engineering.</h3>
        <nav className='my-auto flex flex-col gap-4 cursor-pointer'>
          <a href="#about" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-13'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>about</a>
          <a href="#projects" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-5'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>projects</a>
          <a href="#activities" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-3'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>activites</a>
        </nav>

        <div className=" mt-auto ">
          <p className="text-[#727368] opacity-75">contact me:</p>
          <div className="flex items-center gap-5.5 mt-5">
            <Contact link="https://github.com/nicholasphalim" icon={githubIcon} alt="Github" className="fade-in [animation-delay:400ms]"></Contact> 
            <Contact link="https://www.linkedin.com/in/nicholasphalim/" icon={linkedinIcon} alt="LinkedIn" className="fade-in [animation-delay:470ms]"></Contact> 
            <Contact link="https://www.instagram.com/nicholasphalim/" icon={instagramIcon} alt="Instagram" className="fade-in [animation-delay:540ms]"></Contact> 
            <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={gmailIcon} alt="Gmail" className="fade-in [animation-delay:610ms]"></Contact> 
          </div>
        </div>
      </header>

      <main className="lg:w-1/2 flex flex-col gap-5 ">
        <section id="about" className="flex flex-col gap-8 text-md pt-22 pb-28 pr-35 fade-in [animation-delay:200ms]">
          <h3 className="font-bold text-lg">hello, world 👋! </h3>
          <p>i'm <b>nicholas</b>, an itb student trying to navigate through the world of development and management. </p>
          <p><b>outside of coding</b>, i enjoy photography, videography, music, playing guitar, watching movies, and going to the gym occasionally.</p>
          <p>my <b>favorite artists</b> are dijon, mk.gee, lany, john mayer, olivia dean, the 1975, and many more. <b>some of the films i like</b> are her (2013), back to the future (1985), sinners (2025), and the batman (2022).</p>
          <p><b>you'll also find me playing sports</b>, specifically racket sports such as badminton, tennis, padel, and pickleball.</p>
          <p>other than that, i enjoy playing some video games, like red dead redemption 2 and brawlhalla.</p>
        </section>

        <section id="projects" className="flex flex-col gap-7 pb-14 pr-10 fade-in [animation-delay:320ms]">
          <ProjectCard 
            projectName="fieldpilot🌱" 
            projectDesc={<>farmers pick a location and <b>meta muse spark agents</b> recommends the best crop from climate, soil, and historical data <br></br><br></br> 
                          then they <b>monitor the field daily, automating simple tasks</b> like watering <br></br> <br></br> harvests go to fieldpilot's own marketplace app, so <b>farmers get their deserved income</b>.</>}
            githubLink="https://github.com/EdwinSteve/FieldPilot"
            slides={[fieldPilotHero, fieldPilotHome]}
            logo1={reactIcon} 
            logo2={fastAPIIcon}
            logo3={tailwindIcon}>
          </ProjectCard>
          <ProjectCard 
            projectName="kosmos" 
            projectDesc={<>an <b>all-in-one platform</b> for managing boarding houses. residents' complaints are <b>categorized and matched</b> with verified technicians. <b>billing handled automatically</b>.</>}
            githubLink="https://kosmos-lasti.vercel.app"
            slides={[kosmosPemilik, kosmosPenghuni]}
            logo1={nextjsIcon} 
            logo2={fastAPIIcon}
            logo3={supabaseIcon}>
          </ProjectCard>
          <ProjectCard 
            projectName="drowzydiary" 
            projectDesc={<>a private, <b>voice-first sleep diary and wind-down companion</b>. with evening logging and morning check-ins, complete with weekly observations.</>}
            githubLink="https://github.com/fahdmz/DrowzyDiary"
            slides={[fieldPilotHero, fieldPilotHome]}
            logo1={flutterIcon} 
            logo2={fastAPIIcon}
            logo3={supabaseIcon}>
          </ProjectCard>
          {/* <ProjectCard projectName="transum dashboard" 
            projectDesc={<>a full stack, real-time <b>iot dashboard for bus & bus stop passenger counting</b>.</>}
            githubLink="https://github.com/nicholasphalim/Transum-Dashboard"
            logo1={nextjsIcon} 
            logo2={tailwindIcon}
            logo3={supabaseIcon}>
          </ProjectCard> */}
          <ProjectCard projectName="nimonscooked" 
            projectDesc={<>a java-based <b>'overcooked clone'</b> built with SOLID principles and design patterns, features interactive cooking mechanics and a time-based kitchen simulation.</>}
            githubLink="https://github.com/nicholasphalim/Tubes-OOP-K02-A"
            slides={[nimonsMenu, nimonsPlay, nimonsTutorial]}
            logo2={javaIcon}>
          </ProjectCard>
          <ProjectCard projectName="ganffest 25 web" 
            projectDesc={<>the ganesha film festival website that serves as an <b>information hub and a platform</b> for participants to submit their short films.</>}
            githubLink="https://ganeshafilmfestival.id/"
            slides={[fieldPilotHero, fieldPilotHome]}
            logo1={nextjsIcon}
            logo2={nodejsIcon}
            logo3={tailwindIcon}>
          </ProjectCard>
        </section>

        <section id="activities" className="flex flex-col gap-7 pb-14 pr-10">

        </section>
      </main>
    </div>
  )
}

export default App
