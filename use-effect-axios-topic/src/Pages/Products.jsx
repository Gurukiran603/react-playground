import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Products = () => {
    let [products,setProducts]=useState([])
    useEffect(() => {
        axios.get('https://api.escuelajs.co/api/v1/products')
        .then((res)=>{
            console.log(res.data)
            setProducts(res.data)
        })
    }, [])
    return (
        <div>
            {
                products.map((item)=>{
                    console.log(item)
                    return(
                        <div>

                            <h2>{item.title}</h2>
                            <img src={item.category.image} height={150} width={150} alt="" />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Products