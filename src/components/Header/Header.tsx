import { UserRound, Bell } from "lucide-react";

import "./Header.css";

interface HeaderProps {  
    isAuthenticated: boolean;
}

function Header({ isAuthenticated }: HeaderProps) {
    return (
        <header className="home-header">

            <div className="header-content">
                <div>
                    <span>
                        {isAuthenticated ? "Olá, Maria!" : "Bem-vindo!"}
                    </span>
                    <p>
                        {isAuthenticated 
                        ? "Rua Exemplo, Natal - RN"
                        : "Entre e faça seu pedido"}
                    </p>
                </div>
                {!isAuthenticated ? ( // botão de entrar para usuário não autenticado
                    <button className="login-button">
                        Entrar
                    </button>
                ) : ( // botões de perfil e notificações para usuário autenticado
                    <div>
                        <button arial-label="Perfil">
                            <UserRound />
                        </button>
                        <button arial-label="Notificações">
                            <Bell />
                        </button>
                    </div>
                )}
            </div>

        </header>
    );
}

export default Header;