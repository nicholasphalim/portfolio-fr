import { useState } from 'react';
import linkIcon1 from '../assets/linkIcon1.svg'
import Carousel from './Carousel.jsx'


export default function ProjectCard({ projectName, projectDesc, githubLink, logo1, logo2, logo3, slides }){
    const [isHovered, setIsHovered] = useState(false)
    
    return (
        <div className="pb-7 pr-10 ">
            <a className="flex gap-5 hover:bg-olive-300 transition-all duration-200 px-4 py-4 rounded-lg group relative" href={githubLink} 
                target="_blank" rel='noopener noreferrer'
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <div className="lg:w-2/5 flex flex-col gap-10 text-lg relative group-hover:scale-105 transition-transform duration-300 ">
                    <Carousel slides={slides} isHovered={isHovered}></Carousel>

                    <div className="flex size-7 gap-2 absolute select-none pointer-events-none">
                        {logo1 && (
                            <img src={logo1} className="size-full object-contain rounded-md absolute top-10 
                            group-hover:-translate-x-12
                            group-hover:-translate-y-8
                            group-hover:-rotate-25
                            group-hover:scale-130
                            transition-transform
                            duration-320">
                        </img>)}

                        {logo2 && (
                        <img src={logo2} className="size-full object-contain rounded-md absolute top-10 left-10 
                            group-hover:-translate-x-16
                            group-hover:-translate-y-20
                            group-hover:-rotate-20
                            group-hover:scale-130
                            transition-transform
                            duration-270">
                        </img>)}

                        {logo3 && (
                        <img src={logo3} className="size-full object-contain rounded-md absolute top-10 left-20
                            group-hover:-translate-x-13
                            group-hover:-translate-y-19
                            group-hover:-rotate-10
                            group-hover:scale-130
                            transition-transform
                            duration-200">
                        </img>)}
                        
                    </div>
                </div>
                <div className="lg:w-3/5 ">
                    <h4 className="font-extrabold flex items-center gap-3 text-lg ">{projectName} 
                        <img src={linkIcon1} className="size-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 group-hover:scale-125"></img>
                    </h4>
                    <p className="text-sm mt-3 text-dark opacity-60">{projectDesc}</p>
                </div>
            </a>
        </div>
    )
}