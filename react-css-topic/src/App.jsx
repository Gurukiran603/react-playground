// import React from 'react'

// const App = () => {
//   return (
//     <div>
//       <h1 style={{backgroundColor:"red",color:"white"}}>My name is Prajwal</h1>
//       <p style={{color:"aquax"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos possimus blanditiis similique sequi ab ad aspernatur facilis ipsam quas, distinctio dolorem pariatur beatae cum fuga?</p>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Navbar from './Navbar'
import Employee from './Employee'
import Products from './Products'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Employee/>
      <Products/>
    </div>
  )
}

export default App