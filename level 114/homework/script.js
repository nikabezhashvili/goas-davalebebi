// 1 npm - ი არის node packet maneger და გამოიყენება იმისთვის რომ რაიმე ბიბლიოთეკა გადმოვიწეროთ 

// 2
import chalk from 'chalk';
console.log(chalk.green("Group 97"));


// 3
import lodash from 'lodash';
let nums = [10,20,30,40,50]
const l1 = lodash.shuffle(nums)
const l2 = lodash.shuffle(l1)
console.log(l2);


// 4
import figlet from 'figlet';
console.log(figlet.textSync("Goal-Oriented Academy"));

// 5
import Chance from 'chance';
const chance = new Chance
console.log(chance.phone());
console.log(chance.age());
console.log(chance.birthday());

