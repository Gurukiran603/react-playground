import axios from 'axios';
import React, { useEffect, useState } from 'react'

const product = () => {
    let [product, setproduct] = useState([]);
    let [randomProduct, setRandomProduct] = useState({})
    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then((res) => {
                console.log(res.data);
                setproduct(res.data)
                setRandomProduct(res.data[Math.floor(Math.random() * res.data.length)])
            })
    }, [])
    return (
        <div>
            <img src={randomProduct.image} height={150} width={150} alt="" />
            <h2>{randomProduct.title}</h2>
            <h3>$ {randomProduct.price}</h3>
        </div>
    )
}

export default product