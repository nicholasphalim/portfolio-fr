'use client'

export default function Contact({ link, icon, alt, className = "" }) {
    return (
        <a href={link} className={`size-11 flex items-center justify-center ${className}`} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt={alt} className="size-full object-contain hover:scale-120 duration-200 transition-transform active:scale-120 "></img>
        </a>
    )
}