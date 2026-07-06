// import { useState } from "react";

import { useState } from "react"

// function HOC(OriginalComponent) {
//     function newComponent() {
//         let [count, setCount] = useState(0);
//         let handleCount=()=>{
//             setCount(count+1)
//         }
//         return <OriginalComponent count={count} hanldeCount={handleCount}/>
//     }
//     return newComponent;
// }
// export default HOC;



function Common(OriginalComp){
    function newFun(){
        let [money,setMoney]=useState(10);
        let handleMoney=()=>{
            setMoney(money*2)
        }
        return <OriginalComp money={money} handleMoney={handleMoney}/>
    }
    return newFun


}
export default Common