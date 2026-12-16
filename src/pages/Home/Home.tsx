import Header from "../../components/Header/Header";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";

import "./Home.css";

function Home() {
    // Para iniciar, usar um usuário deslogado
    const isAuthenticated = false;
    return (
        <div className="home-page">
            <Header isAuthenticated={isAuthenticated} />
        
            <main>
                <RestaurantCard />
            </main>
        </div>    
    );
}

export default Home;