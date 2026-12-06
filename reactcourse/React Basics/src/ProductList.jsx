export const ProductList = () =>{
    const products = [{
        id : 1,
        name : "Laptop",
        price : 50000,
    } , {
        id : 2,
        name : "Phones",
        price : 30000,
    } , {
        id : 3,
        name : "Computers",
        price : 40000,
    }]

    return(
        <div>
            <h2>Our Products</h2>
            {
                products.filter((product => {return product.price > 30000})).map((product) => {
                    return(
                        <div key = {product.id}>
                        <h3> {product.name} </h3>
                        <p>Price:{product.price} </p>
                    </div>
                    )
                    
                }) 
            }
        </div>
    )
}