// შექმენით laptop.js და main.js ფაილები. შექმენით ლეპტოპის ობიექტი 
// (brand, processor, ram, storage, screenSize) laptop.js-ში და დააექსპორტეთ იგი, 
// ხოლო main.js-ში შემოიტანეთ (import) და დაბეჭდეთ ამ ობიექტის მხოლოდ brand, 
// processor და ram თვისებების მნიშვნელობები. (module)

const myObj = {
    brand: 'MSI',
    processor: 'i5 13420H',
    ram: '32GB',
    storage: '477GB',
    screenSize: '1920 x 1080',
}

export { myObj }