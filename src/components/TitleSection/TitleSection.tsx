import style from "./TitleSection.module.css"

interface TitleSectionProps {
    title: string;
}

export default function TitleSection({
    title
}: TitleSectionProps) {
    return (
        <div className={style.titleSection}>
            <h4>{title}</h4>
        </div>
    );
}