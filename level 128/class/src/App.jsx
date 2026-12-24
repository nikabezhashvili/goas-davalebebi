import React from 'react'

function App() {
    const imgInfo = {
        imageSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgI3fF6_ebdidZr1lnTEvKusZLVuw2ZKsrhm_Xtxn6ZdQlOo9PBRq1v2VW&s=10',
        imageAlt: 'სურათი წაშლილია',
        imageWidth: 300,
    }
    const status = true
    return (
        <>
            {/* 1 */}
            <img src={imgInfo.imageSrc} alt={imgInfo.imageAlt} width={imgInfo.imageWidth} />

            {/* 2 */}
            
            <p>{status ? 'Status Confirmed!': 'Status Not Confirmed!'}</p>
        </>
    )
}

export default App
