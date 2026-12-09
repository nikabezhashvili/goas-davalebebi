// 1) მოცემული გაქვთ მასივი -->

// გააკეთეთ გაკვეთილზე გაკეთებული მარტივი ნიმუში. პროდუქტების რენდერინგი და კალათაში დამატების ლოგიკა. 

const par = document.getElementById('par')
const allProds = [
    {
        id: 0,
        name: "T-Shirt",
        color: "red",
        size: 42,
        price: 15,
    },
    {
        id: 1,
        name: "Jeans",
        color: "green",
        size: 24,
        price: 12
    },
    {
        id: 2,
        name: "Sweater",
        color: "blue",
        size: 13,
        price: 20
    }
]

allProds.map((el,id) => {
    par.innerHTML += `
    <div>
        <h1>product: ${el.name}</h1>
        <h2>color: ${el.color}</h2>
        <h2>size: ${el.size}</h2>
        <h2>price: ${el.price}</h2>
        <button onclick='add(${id})'>add to card</button>
    </div>
    
    `
})