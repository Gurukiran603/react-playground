// import React from 'react'
// import ComponentC from './Example1/ComponentC'

// const App = () => {
//   let username="ajith";  
//   return (
//     <div>
//       <ComponentC username={username}/>
//     </div>
//   )
// }

// export default App



import React from 'react'
import ComponentC from './Example1/ComponentC'
import UserCOntext from './Example1/userContext';
import QSP from './Example2/QSP';

const App = () => {

  // let username = "Dishanth";
  let userDetails = {
    user: "Dishanth",
    age: 22,
    address: "Mysore"
  }
  return (
    <div>
      {/* <UserCOntext.Provider value={ userDetails}>
        <ComponentC />

      </UserCOntext.Provider> */}
      <QSP/>
    </div>
  )
}

export default App