import linkIcon from '../assets/linkIcon1.svg'

export default function Competitions({ compName, compDesc, date, link }){
    return(
        <a className="group bg-olive-300 lg:bg-transparent lg:hover:bg-olive-300 p-4 lg:mr-10 transition-all duration-200 select-none rounded-lg" href={link} target='_blank'>
            <div className="border-l-3 group-hover:border-l-6 transition-normal duration-100 flex flex-col px-4">
                <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                        <h2 className="text-lg font-bold">{compName} <img src={linkIcon} className="size-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 group-hover:scale-125 inline-block align-middle relative bottom-0.5 will-change-transform"></img></h2>
                        <p className=" text-md text-dark opacity-25 font-bold text-right">{date}</p>
                    </div>
                    <p className="text-sm text-dark opacity-60">{compDesc}</p>
                </div>
            </div>
        </a>
    )
}