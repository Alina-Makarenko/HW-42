// // Напиши скрипт, який, для об'єкта user, послідовно:
// // додає поле mood зі значенням 'happy'
// // замінює значення hobby на 'skydiving'
// // замінює значення premium на false
// // виводить вміст об'єкта user в форматі ключ:значення використовуючи Object.keys() і for...of
const user = {
  hobby: "footbol",
  premium: true,
};
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

const k = Object.keys(user);
for (let i of k) {
  console.log(i, user[i]);
}
// console.log(user);
// // Завдання 2

const obgA = {
  hobby: "footbol",
  premium: true,
  mood: "happy",
  y: 35,
};
const countProps = (obj) => {
  let key = Object.keys(obj);
  return key.length;
};
console.log(countProps(obgA));

// // Напиши функцію countProps(obj), яка рахує кількість властивостей в об'єкті. Функція повертає число — кількість властивостей.
// // Завдання 3

const employee = {
  Olena: 25,
  Ihor: 5,
  Irma: 160,
  Bohdan: 64,
};
function findBestEmployee(employee) {
  let bestName = "";
  let maxTask = 0;
  const entries = Object.entries(employee);
  console.log(entries);
  for (const i of entries) {
    if (i[1] > maxTask) {
      maxTask = i[1];
      bestName = i[0];
    }
  }
  return `${bestName}: ${maxTask}`;
}
console.log(findBestEmployee(employee));

// Напиши функцію findBestEmployee(employees), яка приймає об'єкт співробітників і повертає ім'я найпродуктивнішого (який виконав більше всіх задач). Співробітники і кількість виконаних завдань містяться як властивості об'єкта в форматі "ім'я":"кількість задач".

// Завдання 4

// Напиши функцію countTotalSalary(employees) приймаючу об'єкт зарплат. Функція рахує загальну суму зарплати працівників і повертає її. Кожне поле об'єкта, переданого в функцію, має вигляд "ім'я":"зарплата".
const employees = {
  Anna: 12000,
  Oleg: 15000,
  Ivan: 18000,
  Maria: 14000
};
function countTotalSalary(employees){
    let total = 0;
    for (let salary of Object.values(employees)) {
        total += salary
    }
    return total
}
console.log(countTotalSalary(employees));

// Завдання 5

// Напиши функцію getAllPropValues(arr, prop), яка отримує масив об'єктів і ім'я властивості. Повертає масив значень певної властивості prop з кожного об'єкта в масиві.
const products = [
  { name: "Apple", price: 30, quantity: 50 },
  { name: "Banana", price: 25, quantity: 40 },
  { name: "Orange", price: 35, quantity: 60 },
  { name: "Mango", price: 45, quantity: 20 }
];
const getAllPropValues = (arr, prop) => {
    let value = [];
   for(let i of arr){
    value.push(i[prop])
   }
   return value
}
console.log(getAllPropValues(products, "price"));

// Завдання 6

// Напиши функцію calculateTotalPrice(allProdcuts, productName), яка отримує масив об'єктів та ім'я продукту (значення властивості name). Повертає загальну вартість продукту (ціна * кількість).

// Викличи функції для перевірки працездатності твоєї реалізації.
const allProducts = [
  { name: "Apple", price: 30, quantity: 50 },
  { name: "Banana", price: 25, quantity: 40 },
  { name: "Orange", price: 35, quantity: 60 },
  { name: "Mango", price: 45, quantity: 20 },
];
function calculateTotalPrice(allProdcuts, productName) {
  let allPrice = 0;
  for (let item of allProdcuts) {
    if (item.name === productName) {
      allPrice = item.price * item.quantity;
      break;
    }
  }
  return allPrice;
}
console.log(calculateTotalPrice(allProducts, "Apple"));
