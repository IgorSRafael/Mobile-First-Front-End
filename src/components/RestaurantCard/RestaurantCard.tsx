import logo from "../../assets/logo02.png";
import { Star, ChevronRight } from "lucide-react";

import ImageFrame from "../ImageFrame/ImageFrame";

import "./RestaurantCard.css";

function RestaurantCard() {
    return (
        /* imagem do logo sobreposta as informações de funcionamento e avaliação.  */
        <article className="restaurant-card">
            
            {/* logo */}
            <div className="restaurant-logo">
                <ImageFrame
                    src={logo}
                    alt="Palhoça Gourmet"
                    className="restaurant-logo-img"
                />
            </div>

            {/* informações do restaurante */}
            <div className="restaurant-info">

                <h3>Hamburgueria e açaiteria Palhoça Gourmet</h3>

                {/* informações de funcionamento e botão de acesso à mais detalhes */}
                <div className="restaurant-operation">
                    {/* à esquerda as informações de funcionamento
                        à direita o botão de mais detalhes */}
                        
                    <div className="operation-details">
                        <span>terça à domingo - 16h às 22h</span>
                        <span className="working">Aberto</span>
                    </div>
                    
                    {/* !!! Implemenentar o botão */}
                    <ChevronRight className="operation-arrow" size={12} />
                
                </div>

                {/* informações de avaliação e botão de acesso à mais detalhes */}
                <div className="restaurant-rating">
                    {/* à esquerda as informações de funcionamento
                        à direita o botão de mais detalhes */}

                    <div className="rating-datails">
                        <Star size={13} fill="currentColor" />
                        <span>
                            <strong>4,5</strong> (1,5 mil avaliações)
                        </span>
                    </div>

                    <ChevronRight size={12} className="rating-arrow" />
                </div>

            </div>
        </article>
    );
}

export default RestaurantCard;