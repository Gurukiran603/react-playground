// import React, { useRef } from 'react'

// const Example1 = () => {
//     let h1Ref = useRef()
//     console.log(h1Ref)
//     let targetData = () => {
//         console.log(h1Ref)
//         h1Ref.current.style.backgroundColor = "green";
//         h1Ref.current.style.color = "white";
//     }
//     return (
//         <div>
//             <h1 ref={h1Ref}>Refs Topic</h1>
//             <button onClick={targetData}>Target Data</button>
//         </div>
//     )
// }

// export default Example1


// import React, { useRef, useState } from 'react'

// const Example1 = () => {
//     let imageRef = useRef()
//     let [state, setState] = useState(false);

//     let handleImage = () => {
//         if (!state) {
//             imageRef.current.style.borderRadius = "50%"
//         } else {

//             imageRef.current.style.borderRadius ="0%"
//         }
//         setState(!state)
//     }
//     return (
//         <div>
//             <img onClick={handleImage} ref={imageRef} src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Virat_Kohli_in_PMO_New_Delhi.jpg/250px-Virat_Kohli_in_PMO_New_Delhi.jpg" alt="" />
//         </div>
//     )
// }

// export default Example1


import React, { useRef, useState } from 'react'
import v1 from './Chhota Bheem Title Song(720P_HD).webm'

const Example1 = () => {
    let videoRef = useRef();
    let [video, setVideo] = useState(false);

    let handleVideo = () => {
        if (!video) {
            videoRef.current.play()
        }
        else {
            videoRef.current.pause()
        }
        setVideo(!video)
    }
    return (
        <div>
            <video onClick={handleVideo} src={v1} ref={videoRef} height={500} width={500} controls></video>
        </div>
    )
}

export default Example1