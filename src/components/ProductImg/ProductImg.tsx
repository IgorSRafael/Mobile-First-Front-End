import ImageFrame from "../ImageFrame/ImageFrame";
import style from "./ProductImg.module.css"

/* Definir os atributos do componente ProductImg */
interface ProductImgProps {
    name: string;
    description: string;
    price: number;
    image: string;
}

/*  Componente responsável por  imprimir, 
    à esquerda, a imagem do produto e, 
    à direit as informações do produto como
    nome, descrição e preço.
*/
export default function ProductImg({
    name,
    description,
    price,
    image
}: ProductImgProps) {
    return (
        
        /* No topo de cada ProdutImg terá uma divisória */
        <div className={style.ProdcutImg}>

            {/* Usar o componente ImageFrame para renderizar a imagem */}
            <ImageFrame
                src={image}
                alt={name}
                className={style.imageFrame}
            />

            <div className={style.imageInfo}>
                
                <h3>{name}</h3>
                
                <p>{description}</p>
                
                <span className={style.price}>
                    {price.toLocaleString(
                        'pt-BR', {
                            style: 'currency', currency: 'BRL'
                        }
                    )}
                </span>

            </div>

        </div>
    );
}
