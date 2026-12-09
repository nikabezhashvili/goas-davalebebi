// 1 done

// 2 ok

// 3 done

// 4 done

// 5 
localStorage.setItem('food',JSON.stringify('none'))

// 6 
const food = JSON.parse(localStorage.getItem('food'))
console.log(food);

// 7
localStorage.removeItem('food')


// 8
localStorage.setItem('name',JSON.stringify('nika'))
localStorage.setItem('age',JSON.stringify('15'))
localStorage.clear()

// 9
const age = 21
const promise = new Promise((resolve, reject) => {
    if (age > 20) {
        resolve('ბიძია ხარ ძამია')
    }else{
        reject("პატარა ბალღი ხარ ჯერ")
    }
})

promise
    .then((date) => {console.log(date)})
    .catch((err) => {console.log(err)})

// 10 done

