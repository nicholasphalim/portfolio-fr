
export default function ProjectCard({ projectName, projectDesc, techStack }){
    return (
        <div className="flex gap-5 hover:bg-amber-200 pt-12 pb-14 pr-25 pl-6">
            <div className="lg:w-1/3 flex flex-col gap-5 text-lg">
                <h4 className="font-extrabold">{projectName}</h4>
                <p className="text-xs">{techStack}</p>
            </div>
            <div className="lg:w-2/3">
                <p className="text-sm">{projectDesc}</p>
            </div>
        </div>
    )
}