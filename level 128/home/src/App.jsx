import React from 'react'

function App() {
    
    const imgInfo = {
        imageSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgI3fF6_ebdidZr1lnTEvKusZLVuw2ZKsrhm_Xtxn6ZdQlOo9PBRq1v2VW&s=10',
        imageAlt: 'სურათი წაშლილია',
        imageWidth: 300,
    }
    const age = 19
    const status = age > 18 ? 'Age Confirmed!' : "Age Not Confirmed!"
    /*

    2) class- გამოიყენება იმისთვის რომ ახალ ახალი ობიექტები შევქმათ ერთი და იგივე მახასიათებელით
    className - კიდე გამოიყენება რომ html-ის თეგს გადავცეთ class ატრიბუტს 
    
    მაგიტომაც ეს ორი სხვადასხვა მსოფლიოა


    3) {} გამოიყენება html-ის კოდში იმისთვის რომ ჩავსვათ html-ში პირდაპირ ჩავაიტეგრიროთ js-ის კოდი

    6) done
    
    */
    return (
        <>
        
        {/* ⬇️ 4 ⬇️ */}
        <img src={imgInfo.imageSrc} alt={imgInfo.imageAlt} width={imgInfo.imageWidth} />
        
        {/* ⬇️ 5 ⬇️ */}
        <p>{status}</p>

        </>
    )
}

export default App


