import React from 'react'
/* 

2) კომენტარების სახით ახსენით როგორი თეგებია self-closing თეგები.

self-closing თეგბია ისეთი თეგები რომლებსაც არ აქვთ დამხურავი ნაწილი მაგ

<img src="" alt="" > - ეს არის ჩვეულებრივი html-ის empty tag
<img src="" alt="" /> - ეს კიდე self-closing

მოკლედ განსხვავება ის არის რომ ბოლოში თავისთავს თვითონ ხურავენ / ნიშნით

3) კომენტარების სახით ახსენით რა დანიშნულება აქვს <></> თეგს.
<></> - გამოიყენება იმისთვის რომ ბევრი ელემენტი დავამატოთ react-ით

*/
function App() {
    return (
        <>
            {/* task 4 */}
            <div>
                <h1>task 4</h1>
                <p>task 4</p>
                <ul>
                    <li>list 1</li>
                    <li>list 2</li>
                    <li>list 3</li>
                </ul>
            </div>

            {/* task 5 */}
            <div>
                <button>task5</button>
                <img src="https://archive.smashing.media/assets/344dbf88-fdf9-42bb-adb4-46f01eedd629/d0699f3a-3ce3-43c3-b129-9d1f3bdcc79c/photos-31.jpg" alt="" />
                <ol>
                    <li>list 1</li>
                    <li>list 2</li>
                    <li>list 3</li>
                </ol>
            </div>

            {/* task 6 */}
            <div>
                <table border={2}>
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>surname</th>
                            <th>age</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>nika</td>
                            <td>bezhahsvili</td>
                            <td>16</td>
                        </tr>
                        <tr>
                            <td>gio</td>
                            <td>bezhahsvili</td>
                            <td>17</td>
                        </tr>
                        <tr>
                            <td>mate</td>
                            <td>bezhahsvili</td>
                            <td>8</td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </>
    )
}

export default App
