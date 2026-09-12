
export default function Contact({ link, icon, alt }) {
    return (
        <a href={link} className="size-9 flex items-center justify-center" target="_blank" rel="noopener noreferrer">
            <img src={icon} alt={alt} className="size-full object-contain"></img>
        </a>
    )
}