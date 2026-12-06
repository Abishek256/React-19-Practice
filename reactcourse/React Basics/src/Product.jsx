export const Product = ({title, price, categories, inStock}) =>{
    return(
        <div>
            <h2>
                Product : {title}
            </h2>
            <p>
                Price : {price}
            </p>
            <p>
                Categories : {categories.join(", ")}
            </p>
            <p>
                In Stock : {inStock ? "Available" : "Not Available"}
            </p>
        </div>
    )
}