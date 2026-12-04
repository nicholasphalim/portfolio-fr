import Carousel from './Carousel.jsx'
import linkIcon1 from '../assets/linkIcon1.svg'

export default function ProjectCardMobile({ projectName, projectDesc, githubLink, slides, logo1, logo2, logo3 }) {
    return(    
        <a className="flex flex-col gap-4 bg-olive-300 rounded-lg group relative p-4" 
        target="_blank" rel='noopener noreferrer' href={githubLink}       
        >
            <div className="relative w-full aspect-video">
                <Carousel slides={slides}/>
            </div>

            <div className="flex flex-col gap-1">
                <h3 className="font-bold text-lg flex items-center gap-3">{projectName} <img src={linkIcon1} className="size-3"></img></h3>
                <p className="text-sm text-dark opacity-60">{projectDesc}</p>
                <div className="flex gap-3 mt-2">
                    {logo1 && 
                        <img src={logo1} className="object-contain rounded-md size-7 drop-shadow-md"></img>
                    }
                    {logo2 && 
                        <img src={logo2} className="object-contain rounded-md size-7 drop-shadow-md"></img>
                    }
                    {logo3 && 
                        <img src={logo3} className="object-contain rounded-md size-7 drop-shadow-md"></img>
                    }
                </div>
            </div>
        </a>
    )
}