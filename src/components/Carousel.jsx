import { useState, useEffect } from "react";

export default function Carousel({ slides, isHovered }) {
    const [currentImage, setCurrentImage] = useState(0);
    const canHover = window.matchMedia('(hover: hover)').matches

    const isPlaying = canHover ? isHovered : true
    const slideDelay = canHover ? 1500 : 3500

    useEffect(() => {
        if (!isPlaying) {
            setCurrentImage(0)
            return
        }
        const id = setInterval(() => {
            setCurrentImage(i => (i + 1) % slides.length)   //tiap sekian interval, index + 1 biar ganti ke next slide, 
                                                            //di modulo length arraynya biar pas abis, balik ke awal
        }, slideDelay)
        
        return () => clearInterval(id)
    }, [isPlaying, slides.length, slideDelay])

    return (
        <div className="absolute overflow-hidden -inset-6 " >
            <div className="flex h-full transition-transform duration-1000 lg:duration-500"
                style={{ transform: `translateX(-${currentImage * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <div key={index} className="w-full h-full shrink-0 flex justify-center items-center p-6">
                        <img src={slide} alt="Project preview" className="max-w-full max-h-full rounded-lg border-2 border-bone-dark lg:group-hover:drop-shadow-xl drop-shadow-xl lg:drop-shadow-none"></img>
                    </div>
                ))}
            </div>

        </div>
    )
}