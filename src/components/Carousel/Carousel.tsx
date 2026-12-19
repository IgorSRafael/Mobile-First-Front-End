import { useEffect, useState } from "react";
import style from"./Carousel.module.css";

interface CarouselProps {
    images: string[];   /* Imagens exibidas */
    duration?: number;  /* Tempo de duração de cada imagem */ 
}

export default function Carousel({
    images,
    duration = 5000 /* duração de 5 segundo por padrão */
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
        <section className={style.carousel}>

            {/* Temporizadores */}
            <div className={style.carouselTimers}>
                {images.map((_, index) => (
                    <div
                        key={index}
                        className={style.timer}
                    >
                        
                        <div
                            className={`${style.timerProgress} ${
                                index < currentIndex
                                    ? style.completed
                                    : index === currentIndex
                                    ? style.active
                                    : ""
                            }`}
                            style={{
                                animationDuration: `${duration}ms`
                            }}
                        />

                    </div>
                ))}
            </div>

            <div className={style.carouselImage}>
                {/* Imagem atual */}
                <img 
                    src={images[currentIndex]}
                    alt={`Imagem ${currentIndex + 1}`}
                    className={style.carouselImage}
                />
            </div>

        </section>
    );
}