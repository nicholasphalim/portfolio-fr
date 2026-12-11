import fastAPIIcon from '../assets/techstack/fastapi.png'
import flutterIcon from '../assets/techstack/flutter.png'
import nextjsIcon from '../assets/techstack/nextjs.png'
import supabaseIcon from '../assets/techstack/supabase.webp'
import tailwindIcon from '../assets/techstack/tailwind.webp'
import javaIcon from '../assets/techstack/java.webp'
import nodejsIcon from '../assets/techstack/nodejs.webp'
import reactIcon from '../assets/techstack/react.webp'
import fieldPilotHero from '../assets/projects/fieldpilot/hero.png'
import fieldPilotHome from '../assets/projects/fieldpilot/home.png'
import fieldPilotMarket from '../assets/projects/fieldpilot/market.png'
import kosmosPemilik from '../assets/projects/kosmos/pemilik.png'
import kosmosPenghuni from '../assets/projects/kosmos/penghuni.png'
import nimonsMenu from '../assets/projects/nimonscooked/menu.png'
import nimonsTutorial from '../assets/projects/nimonscooked/howtoplay.png'
import nimonsPlay from '../assets/projects/nimonscooked/play.png'
import gffHome from '../assets/projects/ganffest/home.png'
import gffTentang1 from '../assets/projects/ganffest/tentang1.png'
import gffTentang2 from '../assets/projects/ganffest/tentang2.png'
import gffTentang3 from '../assets/projects/ganffest/tentang3.png'
import drowzyLogin from '../assets/projects/drowzydiary/login.png'
import drowzyChat from '../assets/projects/drowzydiary/chat.png'
import drowzyHome from '../assets/projects/drowzydiary/home.png'
import drowzyProfile from '../assets/projects/drowzydiary/profile.png'
import drowzyRecap from '../assets/projects/drowzydiary/recap.png'

export const projects = [
    {
        projectName: 'fieldPilot🌱',
        projectDesc: <>farmers pick a location and <b>meta muse spark agents</b> recommends the best crop from climate, soil, and historical data <br ></br><br className="hidden lg:block"></br> 
                          then they <b>monitor the field daily, automating simple tasks</b> like watering <br className="hidden lg:block"></br> <br></br> harvests go to fieldpilot's own marketplace app, so <b>farmers get their deserved income</b>.</>,
        projectDescMobile: <>a farming app where <b>meta muse spark agents</b> analyze historical data, climate forecasts, and 
                          <b> real-time soil, weather, and satellite imagery</b>. integrated with our own marketplace.</>,
        githubLink: "https://github.com/EdwinSteve/FieldPilot",
        slides:[fieldPilotHero, fieldPilotHome, fieldPilotMarket],
        logo1: reactIcon, 
        logo2: fastAPIIcon,
        logo3: tailwindIcon,
    },
    {
        projectName: 'kosmos',
        projectDesc: <>an <b>all-in-one platform</b> for managing boarding houses. residents' complaints are <b>categorized and matched</b> with verified technicians. <b>billing handled automatically</b>.</>,
        projectDescMobile: <>an <b>all-in-one platform</b> for managing boarding houses, with <b>automated complaint ticketing</b>, <b>technician matching</b>, and <b>automatic billing</b>.</>,
        githubLink: "https://kosmos-lasti.vercel.app",
        slides:[kosmosPemilik, kosmosPenghuni],
        logo1: nextjsIcon, 
        logo2: fastAPIIcon,
        logo3: supabaseIcon,
    },
    {
        projectName: 'drowzydiary',
        projectDesc: <>a sleep diary app with the <b>CBT-1 insomnia framework</b>, with an emphasis on <b>calming and reducing anxiety</b> for users to ease their way to sleep. 
                          <br></br><br></br>using <b>TTS and voice chats</b> to emulate talking to someone. 2 main features: <b>users vent, app listens + keyword extractions, classifying sleep habit factors.</b></>,
        projectDescMobile: <>a sleep diary app with <b>CBT-1 insomnia framework</b>, help users fall asleep. 
                          using <b>TTS</b> to emulate talking to someone. <b>users vent, app listens + classifies sleep habit factors.</b></>,
        githubLink: "https://github.com/fahdmz/DrowzyDiary",
        slides:[drowzyLogin, drowzyHome, drowzyChat, drowzyRecap, drowzyProfile],
        logo1: flutterIcon, 
        logo2: fastAPIIcon,
        logo3: supabaseIcon,
    },
    {
        projectName: 'nimonscooked',
        projectDesc: <>a java-based <b>'overcooked clone'</b> built with SOLID principles and design patterns, features interactive cooking mechanics and a time-based kitchen simulation.</>,
        githubLink: "https://github.com/nicholasphalim/Tubes-OOP-K02-A",
        slides:[nimonsMenu, nimonsPlay, nimonsTutorial], 
        logo2: javaIcon
    },
    {
        projectName: "ganffest '25 web",
        projectDesc: <>the ganesha film festival website that serves as an <b>information hub and a platform</b> for participants to submit their short films.</>,
        githubLink: "https://ganeshafilmfestival.id/",
        slides:[gffHome, gffTentang1, gffTentang2, gffTentang3],
        logo1: nextjsIcon, 
        logo2: nodejsIcon,
        logo3: tailwindIcon,
    },

]