import "./ImageFrame.css"

/* Atributos da classe ImageFrame */
interface ImageFrameProps {
    src: string;
    alt: string;
    className?: string; /* o ID é opcional */
    /* !!! Provavelmente será necessário atribuir a forma de preencher a imagem */
}

/* Função para exibir uma imagem com título */
export default function ImageFrame({
    src,
    alt,
    className
}: ImageFrameProps) {
    return(

        <div 
            className={
                `image-frame ${className ?? ""}`
            }
        >

            <img src={src} alt={alt} />

        </div>

    );
}