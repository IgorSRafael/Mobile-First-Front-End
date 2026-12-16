import Header from "../../components/Header/Header";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import Carousel from "../../components/Carousel/Carousel"

import "./Home.css";

const isAuthenticated = false;

const images = Object.values(
    import.meta.glob(
        "../../assets/products/*.{jpg, jpeg,png, webp}",
        {
            eager: true,
            query: "?url",
            import: "default"
        }
    )
) as string[];

export default function Home() {

    return (
        <div className="home-page">
            <Header isAuthenticated={isAuthenticated} />
        
            <main className="home-content">
                <RestaurantCard />
                <div className="content-highlights">
                    <h4>Destaques</h4>
                    <Carousel
                        images={images}
                        duration={4000}
                    />
                </div>
            </main>
        </div>    
    );
}