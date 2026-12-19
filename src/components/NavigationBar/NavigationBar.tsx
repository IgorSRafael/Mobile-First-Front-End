import style from "./NavigationBar.module.css"
import {House, Search, Receipt} from "lucide-react"
import Button from "../Button/Button";

export default function NavigationBar() {
    return (

        <div className={style.navigationBar}>
            
            <Button 
                icon={House}
                iconSize={30}
                className={style.homeButton} 
            />

            <Button
                icon={Search}
                iconSize={30}
                className={style.searchButton} 
            />

            <Button 
                icon={Receipt}
                iconSize={30}
                className={style.receiptButton}
            />
                
        </div>
        
    );
}