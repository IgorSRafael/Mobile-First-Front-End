import type { LucideIcon } from "lucide-react";
import style from "./Button.module.css"

interface ButtonProps {
    title?: string;
    icon?: LucideIcon;
    iconSize?: number;
    className?: string;
}

export default function Button({
    title,
    icon: Icon,
    iconSize = 20,
    className
}: ButtonProps) {
    return (

        <button className={`${style.button} ${className ?? ""}`}>
            {Icon && <Icon size={iconSize} />}
            {title}
        </button>

    );
}