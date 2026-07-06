import React from 'react'
import Style from './products.module.css'

const Products = () => {

    const products = [
        {
            id: 1,
            name: "Laptop",
            category: "Electronics",
            brand: "Dell",
            price: 65000,
            discount: 10,
            image: "https://www.digitaltrends.com/uploads/2024/07/surface-laptop-7-06-e1746774119939.jpg"

        },
        {
            id: 2,
            name: "Smartphone",
            category: "Electronics",
            brand: "Samsung",
            price: 35000,
            discount: 15,
            image: "https://m.media-amazon.com/images/I/71vRZZ+FCiL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 3,
            name: "Headphones",
            category: "Accessories",
            brand: "Sony",
            price: 4500,
            discount: 5,
            image: "https://www.portronics.com/cdn/shop/files/portronics_muffs_m8_over_ear_hybrid_anc_bluetooth_headphone.jpg?v=1774435529"
        },
        {
            id: 4,
            name: "Smart Watch",
            category: "Wearables",
            brand: "Apple",
            price: 42000,
            discount: 8,
            image: "https://imoostore.in/cdn/shop/files/imoo_Z1_Kids_Smart_Watch_-_Bamboo_Green.webp?v=1771308218&width=600"
        },
        {
            id: 5,
            name: "Keyboard",
            category: "Accessories",
            brand: "Logitech",
            price: 2500,
            discount: 12,
            image: "https://m.media-amazon.com/images/I/71ZQjdvguTL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 6,
            name: "Mouse",
            category: "Accessories",
            brand: "HP",
            price: 1200,
            discount: 0,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx3qARXQdkyZYhkR35oeGLmLoIWjODSqbNbA&s"
        },
        {
            id: 7,
            name: "Monitor",
            category: "Electronics",
            brand: "LG",
            price: 18000,
            discount: 20,
            image: "https://images.philips.com/is/image/philipsconsumer/2d8237082fdf48d9b716b019010ce543?wid=700&hei=700&$pnglarge$"
        },
        {
            id: 8,
            name: "Printer",
            category: "Office",
            brand: "Canon",
            price: 9500,
            discount: 7,
            image: "https://www.canon-europe.com/media/G4000_SS_ink_ADF_en_1920x1080_tcm13-1559884.jpg"
        },
        {
            id: 9,
            name: "Tablet",
            category: "Electronics",
            brand: "Lenovo",
            price: 28000,
            discount: 18,
            image: "https://www.canon-europe.com/media/G4000_SS_ink_ADF_en_1920x1080_tcm13-1559884.jpg"
        },
        {
            id: 10,
            name: "Speaker",
            category: "Audio",
            brand: "JBL",
            price: 6500,
            discount: 10,
            image: "https://www.portronics.com/cdn/shop/files/Portronics_Apollo_30_30W_Portable_Wireless_Bluetooth_Speaker_with_Mic.jpg?v=1760425814"
        }
    ];
    return (
        <section className={Style.mainContainer}>
            {
                products.map((prod)=>{
                    console.log(prod)
                    return(
                        <aside className={Style.card}>
                            <img src={prod.image} alt="" />
                            <h3>{prod.name}</h3>
                            <h3>{prod.brand}</h3>
                            <h3>{prod.category}</h3>
                            <h3>₹ {prod.price}</h3>

                        </aside>
                    )
                })
            }
        </section>
    )
}

export default Products