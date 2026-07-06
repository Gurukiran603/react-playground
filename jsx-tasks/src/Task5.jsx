import React from 'react'

const Task5 = () => {
    let products = [
        {
            productId: 1,
            productName: "Rice 10Kg",
            prodictPrice: 850,
            productImage: "https://www.vishalmegamart.com/dw/image/v2/BGHT_PRD/on/demandware.static/-/Sites-vmm-fmcg-master-catalog/default/dwcbaa0789/images/large/1313005626.jpg?sw=900&sh=900",
            category: "Grocery"
        },
        {
            productId: 2,
            productName: "Oil",
            prodictPrice: 167,
            productImage: "https://www.bbassets.com/media/uploads/p/l/274120_7-sunpure-refined-sunflower-oil.jpg",
            category: "Grocery"
        },
        {
            productId: 3,
            productName: "Wheet 10kg",
            prodictPrice: 450,
            productImage: "https://tiimg.tistatic.com/fp/2/007/934/10-kilogram-pack-aashirvaad-maida-free-chakki-fresh-whole-wheat-flour-023.jpg",
            category: "Grocery"
        },
        {
            productId: 4,
            productName: "Sugar 5Kg",
            prodictPrice: 250,
            productImage: "https://5.imimg.com/data5/SELLER/Default/2023/12/366043106/IX/KK/YU/78296977/independence-crystal-sugar.webp",
            category: "Grocery"
        },
        {
            productId: 5,
            productName: "Peas 5Kg",
            prodictPrice: 300,
            productImage: "https://www.bbassets.com/media/uploads/p/xl/10000284_16-fresho-green-peas.jpg",
            category: "Grocery"
        }
    ]
    console.log(products)
    return (
        <div>
            {
                products.map((item) => {
                    console.log(item)
                    return (
                        <>
                            <h1>{item.productName}</h1>
                            <img src={item.productImage} height={150} width={150} alt="" />
                            <h2>₹ {item.prodictPrice}</h2>
                            <h2>{item.category}</h2>
                        </>
                    )
                })
            }
        </div>
    )
}

export default Task5