import githubIcon from './assets/github.png'
import linkedinIcon from './assets/linkedin.svg'
import instagramIcon from './assets/ig.svg'
import gmailIcon from './assets/gmail.svg'
import arrowIcon from './assets/arrow.svg'
import Contact from "./components/Contact.jsx"
import ProjectCard from './components/ProjectCard.jsx'
import ProjectCardMobile from './components/ProjectCardMobile.jsx'
import Competitions from './components/Competitions.jsx'
import { projects } from './data/projects.jsx'
import { competitions } from './data/competitions.jsx'

function App() {

  return (
    <div className="font-mono flex flex-col lg:flex-row z-10">
     <header className="px-7 pt-13 lg:w-1/2 lg:pt-22 lg:pb-28 lg:pl-40 lg:pr-40 flex flex-col gap-4 lg:gap-7 lg:h-screen lg:sticky lg:top-0 ">
        <div className="flex items-center lg:gap-7 gap-5 justify-start">
          <div className="fade-in shrink-0 w-26 lg:w-34 aspect-square">
            <img src="/selfPhoto.jpeg" alt="Self photo" className="rounded-full hover:animate-spin active:scale-110 transition-all duration-200 h-full w-full object-cover" ></img>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#727368] underline 
              text-shadow-lg fade-in [animation-delay:100ms] leading-snug min-w-0 text-start">nicholas <br className="lg:hidden"></br>halim</h1>
        </div>
        <p className="text-xl lg:text-2xl font-bold fade-in [animation-delay:150ms]">aspiring software engineer</p>
        <p className="text-md fade-in [animation-delay:200ms] lg:-mt-3 ">itb student with a deep interest in web development & software engineering.</p>
        <nav className='hidden my-auto lg:flex flex-col gap-4 cursor-pointer fade-in [animation-delay:300ms]'>
          <a href="#about" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-13 active:opacity-100'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>about</a>
          <a href="#projects" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-5'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>projects</a>
          <a href="#competitions" className='flex items-center gap-4 group w-fit opacity-45 hover:opacity-100 pr-3'><hr className="border w-8 group-hover:w-17 transition-normal duration-200"></hr>competitions</a>
        </nav>

        <div className="mt-7 lg:mt-auto ">
          <p className="text-[#727368] opacity-75 fade-in [animation-delay:400ms]">contacts:</p>
          <div className="flex items-center gap-5.5 mt-4 lg:mt-5">
            <Contact link="https://github.com/nicholasphalim" icon={githubIcon} alt="Github" className="fade-in [animation-delay:400ms]"></Contact> 
            <Contact link="https://www.linkedin.com/in/nicholasphalim/" icon={linkedinIcon} alt="LinkedIn" className="fade-in [animation-delay:470ms]"></Contact> 
            <Contact link="https://www.instagram.com/nicholasphalim/" icon={instagramIcon} alt="Instagram" className="fade-in [animation-delay:540ms]"></Contact> 
            <Contact link="https://mail.google.com/mail/?view=cm&fs=1&to=nicholashalim28@gmail.com" icon={gmailIcon} alt="Gmail" className="fade-in [animation-delay:610ms]"></Contact> 
          </div>
        </div>
      </header>

      <main className="lg:w-1/2 flex flex-col gap-15 lg:gap-5 px-7">
        <section id="about" className="flex flex-col leading-snug lg:leading-normal gap-5 lg:gap-8 lg:text-md max-lg:text-sm pt-20 lg:pt-22 lg:pb-28 lg:pr-35 fade-in [animation-delay:200ms]">
          <h1 className="lg:hidden text-xl mb-4 underline font-bold">about</h1>
          <h2 className="font-bold text-lg hidden lg:block">hello, world 👋! </h2>
          <p> <span className="lg:hidden font-bold">hello, world 👋! </span>i'm <b>nicholas</b>, an itb student trying to navigate through the world of development and management. </p>
          <p><b>outside of coding</b>, i enjoy photography, videography, music, playing guitar, watching movies, and going to the gym occasionally.</p>
          <p>my <b>favorite artists</b> are dijon, mk.gee, lany, john mayer, olivia dean, the 1975, and many more. <b>some of the films i like</b> are her (2013), back to the future (1985), sinners (2025), and the batman (2022).</p>
          <p><b>you'll also find me playing sports</b>, specifically racket sports such as badminton, tennis, padel, and pickleball.</p>
          <p>other than that, i enjoy playing some video games, like red dead redemption 2 and brawlhalla.</p>
        </section>

        {/* Projects section for desktop layouts */}
        <section id="projects" className="lg:flex flex-col lg:gap-7 lg:pb-14 lg:pr-10 fade-in [animation-delay:320ms] hidden ">
          <h2 className="sr-only">projects</h2>
            {projects.map(p => (
              <ProjectCard key={p.projectName} {...p} />
            ))}
          <a className="font-bold hidden items-center gap-3 w-fit">view all projects <img src={arrowIcon} className="size-3.5" alt="Arrow icon"></img></a>
        </section>

        {/* Projects section for mobile layouts */}
        <section id="projects-mobile" className="fade-in [animation-delay:320ms] flex flex-col gap-6 lg:hidden">
          <h1 className="lg:hidden text-xl mb-4 underline font-bold">projects</h1>
            {projects.map(p => (
              <ProjectCardMobile key={p.projectName} {...p} projectDesc={p.projectDescMobile ?? p.projectDesc} />
            ))}
          <a className="font-bold hidden items-center gap-3 w-fit">view all projects <img src={arrowIcon} className="size-3.5" alt="Arrow icon"></img></a>
        </section>

        <section id="competitions" className="flex flex-col gap-6 lg:gap-3 lg:pb-14 lg:pr-10">
          <h1 className="lg:hidden text-xl mb-4 underline font-bold">competitions</h1>
          {competitions.map(c => (
            <Competitions key={c.compName} {...c}/>
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
