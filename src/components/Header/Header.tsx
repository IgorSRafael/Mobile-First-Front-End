import { UserRound, Bell } from "lucide-react";

import style from "./Header.module.css";

// interface HeaderProps {  
//     isAuthenticated: boolean;
// }

/**
 * 
 * @returns 
 */
function Header() {
    return (
        
        <header className={style.header}>
            
            {/* à esquerda: saudação ao usuário */}
            <div className={style.headerGreetings}>
                <span>
                    {/* {isAuthenticated ? "Olá, Maria!" : "Bem-vindo!"} */}
                    Bem-vindo!
                </span>
                <p>
                    {/* {isAuthenticated 
                    ? "Rua Exemplo, Natal - RN"
                    : "Entre e faça seu pedido"} */}
                    Entre e faça seu pedido.
                </p>
            </div>
            
            {/* à direita: botões */}
            <div className={style.headerButtons}>
            {/* {!isAuthenticated ? (  */}
                <button className={style.buttonLogin}>
                    Entrar
                </button>
            {/* ) : (  */}
                {/* // 
                    <button arial-label="Perfil">
                        <UserRound />
                    </button>
                    <button arial-label="Notificações">
                        <Bell />
                    </button>
                 */}
            {/* )} */}
            </div>
        </header>
    );
}

export default Header;