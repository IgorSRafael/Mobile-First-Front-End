import type { attributes }  from "../../types/attributes"
import ProductImg from "../ProductImg/ProductImg"

import style from "./ListItems.module.css"

/* !!! attributes deve ser importado ou declarado aqui mesmo? */

interface ListItemsProps {
    productList: attributes[]
    /* !!! Aqui teremos que implementar botões de aumentar, diminuir e excluir item */
}

export default function ListItems({ productList }: ListItemsProps) {
    return (
        <div className={style.listItems}>
            {/* Percorrer cada item e para cada item exibir o informativo */}
            {productList.map((product) => (
                <div
                    key={product.id}
                    className={style.producField}
                >
                    {/* Exibir o produto */}
                    <ProductImg {...product} />

                </div>
            ))}

        </div>
    );
}