import Button from "../Button/Button";

import style from "./Header.module.css";

// interface HeaderProps {  
//     isAuthenticated: boolean;
// }

export default function Header() {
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
                <Button 
                    title="Entrar"
                    className={style.buttonLogin}
                />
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