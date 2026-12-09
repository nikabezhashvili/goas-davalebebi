const { faker } = require('@faker-js/faker');

const name = faker.person.fullName()
const lastName = faker.person.lastName()
const birthdate = faker.date.birthdate()
const email = faker.internet.email()
console.log(name);
console.log(lastName);
console.log(birthdate);
console.log(email);
