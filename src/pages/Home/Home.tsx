import Header from "../../components/Header/Header";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import TitleSection from "../../components/TitleSection/TitleSection";
import Carousel from "../../components/Carousel/Carousel";
import ListItems from "../../components/ListItem/ListItems";
import NavigationBar from "../../components/NavigationBar/NavigationBar";

import { sanduichesGourmetList } from "../../data/sanduichesGourmetList";
import { sanduichesDaCasa } from "../../data/sanduichesDaCasa";
import { sanduichesClassicos } from "../../data/sanduichesClassicos";

import style from "./Home.module.css";

/* Variáveis para a seção mainHighlights */
const images = Object.values( /* Imagens que serão exibidas no carrossel */
    import.meta.glob(
        "../../assets/products/*.{jpg, jpeg,png, webp}",
        {
            eager: true,
            query: "?url",
            import: "default"
        }
    )
) as string[];

const duration = 5000; /* Duração de exibição de cada imagem do carrossel em ms */

export default function Home() {

    return (

        <div className={style.home}>

            {/* Cabeçalho fixo */}
            <header className={style.homeHeader}>    
                <Header />
            </header>
            
            {/* Conteúdo rolável da página */}
            <main className={style.homeMain}>
                
                <section className={style.mainCard}>
                    {/* Card com as informações de funcionamento e avaliação */}
                    <RestaurantCard />
                </section>

                {/* Seção de destaques */}
                <section className={style.mainHighlights}>

                    {/* Título da seção Destaques */}
                    <TitleSection title="Destaques" />
                    
                    {/* Carrossel autoplay */}
                    <div className={style.highlightsCarousel}>
                        
                        <Carousel
                            images={images}
                            duration={duration}
                        />
                        
                    </div>
                    
                </section>

                {/* lista de produtos dispiníveis à venda */}
                <section className={style.listItems}>
                    
                    {/* sublista de sanduíches gourmet */}
                    <div className={style.itemsGourmet}>
                        {/* Título a subseção de produtos à venda */}
                        <TitleSection title="Sanduíches gourmet" />
                        {/* Lista de produtos */}
                        <div className={style.gourmetList}>
                            <ListItems 
                                productList={sanduichesGourmetList}
                            />
                        </div>
                    </div>

                    {/* sublista de sanduíches da casa */}
                    <div className={style.itemsDaCasa}>
                        <TitleSection title="Sanduíches da casa" />
                        <div className={style.daCasaList}>
                            <ListItems
                                productList={sanduichesDaCasa}
                            />
                        </div>
                    </div>
                    
                    {/* sublista de sanduíches clássicos */}
                    <div className={style.itemsClassicos}>
                        <TitleSection title="Sanduíches clássicos" />
                        <div className={style.classicosList}>
                            <ListItems
                                productList={sanduichesClassicos}
                            />
                        </div>
                    </div>

                </section>

                {/* Seção de barra de navegação*/}
                <section className={style.mainNavigationBar}>
                    <NavigationBar/>
                </section>
            </main>

        </div>    
    );
}