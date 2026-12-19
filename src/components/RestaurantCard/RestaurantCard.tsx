import logo from "../../assets/logo02.png";
import { Star, ChevronRight } from "lucide-react";
import ImageFrame from "../ImageFrame/ImageFrame";

import style from "./RestaurantCard.module.css";

function RestaurantCard() {
    return (

        /* imagem do logo sobreposta as informações de funcionamento e avaliação.  */
        <article className={style.restaurantCard}>
            
            {/* logo */}
            <div className={style.restaurantLogo}>
                <ImageFrame
                    src={logo}
                    alt="Palhoça Gourmet"
                    className={style.restaurantLogoImage}
                />
            </div>

            {/* informações do restaurante */}
            <div className={style.restaurantInfo}>

                <h3>Hamburgueria e açaiteria Palhoça Gourmet</h3>

                {/* informações de funcionamento e botão de acesso à mais detalhes */}
                <div className={style.restaurantOperation}>
                    {/* à esquerda as informações de funcionamento
                        à direita o botão de mais detalhes */}
                        
                    <div className={style.operationInfo}>
                        <span>terça à domingo - 16h às 22h</span>
                        <span className={style.operationStatus}>Aberto</span>
                    </div>
                    
                    {/* !!! Implemenentar o botão */}
                    <ChevronRight className={style.operationAcces} size={12} />
                
                </div>

                {/* informações de avaliação e botão de acesso à mais detalhes */}
                <div className={style.restaurantRating}>
                    {/* à esquerda as informações de funcionamento
                        à direita o botão de mais detalhes */}

                    <div className={style.ratingInfo}>
                        {/*!!! Implementar notas dinâmicas*/}
                        <Star 
                            size={13}
                            color="#F5B50A"
                            fill="#F5B50A"
                            strokeWidth={1.5} 
                        />
                        <span>
                            <b>4,5</b> (1,5 mil avaliações)
                        </span>
                    </div>

                    <ChevronRight size={12} className={style.ratingAccess} />
                </div>

            </div>
        </article>
    );
}

export default RestaurantCard;