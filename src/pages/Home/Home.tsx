import Header from "../../components/Header/Header";

import "./Home.css";

function Home() {
    // Para iniciar, usar um usuário deslogado
    const isAuthenticated = false;
    return (
        <div className="home-page">
            <Header isAuthenticated={isAuthenticated} />
        </div>    
    );
}

export default Home;