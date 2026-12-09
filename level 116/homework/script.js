// // 1) done

// // 2) done

// // 3) done

// // 4)
// localStorage.setItem('movie', JSON.stringify('none'))

// // 5)
// const movie = JSON.parse(localStorage.getItem('movie'))
// console.log(movie);

// // 6)
// localStorage.removeItem('movie')

// // 7)
// localStorage.setItem('city', JSON.stringify('Tbilisi'))
// localStorage.setItem('country', JSON.stringify('Georgia'))
// localStorage.clear()

// // 8)
// const score = 85

// const promise = new Promise((resolve, reject) => {
//     if (score >= 51) {
//         resolve('გილოცავთ, გამოცდა ჩაბარებულია')
//     } else {
//         reject('სამწუხაროდ, ჩაიჭერით')
//     }
// })

// promise
//     .then((date)=>{console.log(date)})
//     .catch((err)=> {console.log(err)})

// 9) done

// 10) done
// const balance = 120
// const promise = new Promise((resolve, reject)=>{
//     if (balance >= 100) {
//         resolve( "ტრანზაქცია წარმატებით შესრულდა")
//     } else {
//         reject("ანგარიშზე არასაკმარისი თანხაა")
//     }
// })
// promise.then((date) => {console.log(date)}).catch((err) => {console.log(err)})

// 11) done





// 12)
// const battery = 15
// const promise = new Promise((resolve, reject)=>{
//     if (battery > 20) {
//         resolve("ელემენტის მუხტი საკმარისია")
//     } else {
//         reject("ელემენტი ჯდება, შეაერთეთ დამტენზე")
//     }
// })

// promise.then((date) => {console.log(date)}).catch((err) => {console.log(err)})

// 13)
import { book } from "./book.js";

console.log(book.title);
console.log(book.autor);
console.log(book.genre);
