import React from 'react'

const Task2 = () => {
    let products = [
        {
            productId: 1,
            productName: "Rice",
            productPrice: 50,
            category: "Grocery",
            productImage: "https://5.imimg.com/data5/SELLER/Default/2024/11/466450387/FH/LL/CE/64616408/img-20241118-wa0080-500x500.jpg"
        },
        {
            productId: 2,
            productName: "Oil",
            productPrice: 167,
            category: "Grocery",
            productImage: "https://www.bbassets.com/media/uploads/p/l/274120_7-sunpure-refined-sunflower-oil.jpg"
        },
        {
            productId: 3,
            productName: "Wheet",
            productPrice: 60,
            category: "Grocery",
            productImage: "https://tiimg.tistatic.com/fp/2/007/934/10-kilogram-pack-aashirvaad-maida-free-chakki-fresh-whole-wheat-flour-023.jpg"
        }

    ]
    console.log(products)
    let randomProduct=products[Math.floor(Math.random()*products.length)]
    console.log(randomProduct)
    return (
        <div>
            <h1>{randomProduct.productName}</h1>
            <img src={randomProduct.productImage} height={150} width={150} alt="" />

        </div>
    )
}

export default Task2