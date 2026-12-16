import { useEffect, useState } from "react";
import "./Carousel.css";

/* O carousel recebe um vetor de imagens e o tempo de duração do autoplay */
interface CarouselProps {
    images: string[];
    duration?: number;
}

export default function Carousel({
    images,
    duration = 5000
}: CarouselProps) {
    
    
    const [currentIndex, setCurrentIndex] = useState(0);

    /* Autoplay */
    useEffect(() => {

        /* Não iniciar o temporizador caso tenha apenas uma ou nenhuma imagem */
        if (images.length <= 1) return;
        
        /* Setar a imagem a cada ciclo do temporizador */
        const timer = setTimeout(() => {
            
            /* Setar a imagem com base no vetor de imagens */
            setCurrentIndex((previousIndex) => 

                /* Quando chegar na última imagem, 
                a proxima será a primeira pela propriedade do mod */
                (previousIndex + 1) % images.length
            );
        }, duration);

        /* Cancelar o temporizador anterior para evitar trocas inesperadas de imagens */
        return () => clearTimeout(timer);

    }, [currentIndex, duration, images.length]);

    return (
        <section className="carousel">

            {/* imagem atual */}
            <img 
                src={images[currentIndex]}
                alt={`Imagem ${currentIndex + 1}`}
                className="carousel-image"
            />

            {/* indicadores de tempo */}
            <div className="carousel-indicators">
                {images.map((_, index) => (
                    <div
                        key={index}
                        className="carousel-indicator"
                    >
                        
                        <div
                            className={`carousel-progress ${
                                index < currentIndex
                                    ? "completed"
                                    : index === currentIndex
                                    ? "active"
                                    : ""
                            }`}
                            style={{
                                animationDuration: `${duration}ms`
                            }}
                        />

                    </div>
                ))}
            </div>

        </section>
    );
}