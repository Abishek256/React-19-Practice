import {MenuItem} from "./MenuItem";

export const Menu = () =>{

    const handleOrder = (name,price) =>{
        alert(`You have ordered ${name} for ${price} `);
    }
    return(
        <div>
            <h2>Menu Details</h2>
            <MenuItem name ="Pizza" price ={150} onOrder={handleOrder} />
            <MenuItem name ="Burger" price ={250} onOrder={handleOrder} />
            <MenuItem name ="Fries" price ={100} onOrder={handleOrder} />
        </div>
    )
}