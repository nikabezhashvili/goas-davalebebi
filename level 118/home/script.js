/*
1) ვისაც არ გაგიკეთებიათ და წარგიდგენიათ პრეზენტაცია, აუცილებლად 
გაამზადეთ და შემდეგზე ჩამაბარეთ.

2) react არის js-ის ბიბლიოთეკა რომელიც გამოიყენება იმისთვის რომ შევქმნათ ვებგვერდის ინტერფეისუ

3) React ავტომატურად ანახლებს მხოლოდ შეცვლილ ნაწილს აქედან გამომდინარე უფრო სწრაფია და გვაძლევს უფლებას კოდის ნაწილებად დაყოფას

4) done



5) 
let speed = 95
const myPromis = new Promise((resolve, reject) => {
    if (speed <= 80) {
        resolve('სიჩქარე ნორმის ფარგლებშია')
    } else {
        reject('სიჩქარის გადაჭარბება! შეანელეთ სვლა')
    }
})

myPromis.then(res => console.log(res)).catch(err => console.log(err))



6) done

7)
const temperature = 24
const myPromis2 = new Promise((resolve, reject) => {
    if (temperature > 18) {
        console.log("ტემპერატურა კომფორტულია");
    } else {
        console.log("ოთახში ცივა, ჩართეთ გათბობა");
    }
})

myPromis2.then(res => console.log(res)).catch(err => console.log(err))


8)
class Product {
    constructor(name, price) {
        this.name = name
        this.price = price
    }
    static getCheaper(product1,product2){
        if (product1.price < product2.price) {
            console.log(product1.name);
        } else {
            console.log(product2.name);
        }
    }
}


*/
