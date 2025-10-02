
// // array –მასივები არის სიები, რომლებიც ინახავს მონაცემებს JavaScript-ში.
// // მასივში შეგვიძლია შევინახოთ ნებისმიერი მონაცემთა ტიპი —

// let colors = ["red", "green", "blue"];
// let numbers = [1, 2, 3, 4, 5];
// let mixed = [42, "Hello", true, null];

// // Index-ით წვდომა
// console.log(colors[0]);
// console.log(colors[2]);
// // შეცვლა;
// colors[1] = "yellow";
// console.log(colors);

// console.log(colors);
// // Array length
// console.log(colors.length);

// ////////////////
// სავარჯიშო – ელემენტებზე წვდომა
// // მოცემულია მასივი

// const famousSayings = [
//   "Fortune favors the brave.",
//   "A joke is a very serious thing.",
//   "Where there is love there is life.",
// ];
// // შექმენი ცვლადი listItem და შეინახე მასში famousSayings მასივის პირველი ელემენტი.
// // დაბეჭდე console.log()-ით.

// // დაბეჭდე მესამე ელემენტი პირდაპირ, ცვლადის გარეშე.

// // დაბეჭდე მეოთხე ელემენტი

////////////////////////////////////

// სავარჯიშო –  ელემენტის შეცვლა

// მოცემულია მასივი
// let groceryList = ['bread', 'tomatoes', 'milk'];
// შეცვალე მასივის მე2 ელემენტი "avocados"–ით

////////////////////
// მასივები let და const-ით
// const მასივი → შიგთავსის შეცვლა შესაძლებელია, მთლიანად გადაფარვა არა.

// let მასივი → შეგვიძლია შევცვალოთ შიგთავსიც და მთელი მასივიც.

// --- const მასივი ---
// const fruits = ['Apple', 'Banana', 'Cherry'];

// fruits[1] = 'Orange';
// console.log(fruits);

// // მთლიანად ახალი მასივის მინიჭება აკრძალულია
// // fruits = ['Mango', 'Peach'];

// // --- let მასივი ---
// let animals = ['Dog', 'Cat', 'Elephant'];

// // შიგთავსის შეცვლა შეიძლება
// animals[2] = 'Lion';
// console.log(animals);

// // მთლიანად ახალი მასივის მინიჭებაც შეიძლება
// animals = ['Tiger', 'Wolf'];
// console.log(animals);

/////////////////////////

// მასივის მეთოდები https://www.w3schools.com/js/js_array_methods.asp

////////////////////
// .push()	    ამატებს ელემენტს ბოლოში
// .pop()	    შლის ბოლო ელემენტს და აბრუნებს მას
// .shift()	    შლის პირველ ელემენტს და აბრუნებს მას
// .unshift()	ამატებს ელემენტს დასაწყისში
// .slice()	    ამოჭრის მასივის ნაწილს (არ ცვლის ორიგინალს)
// .splice()	ამოჭრის და ცვლის ელემენტებს (ცვლის ორიგინალს)
// .concat()	აერთებს ორ ან მეტ მასივს
// .join(",")	აკავშირებს ელემენტებს სტრიქონში, გამყოფით
// .length  	აბრუნებს მასივის სიგრძეს
// .indexOf()	აბრუნებს ელემენტის ინდექსს ან -1-ს
// .filter()	ფილტრავს ელემენტებს პირობის მიხედვით
// .map()	    გარდაქმნის მასივის თითოეულ ელემენტს
// .sort()	    ალაგებს ელემენტებს
// //

// სავარჯიშო  მოცემული მასივი
// const groceryList = [
//   "orange juice",
//   "bananas",
//   "coffee beans",
//   "brown rice",
//   "pasta",
//   "coconut oil",
//   "plantains",
// ];

// 1. წაშალე პირველი ელემენტი

// 2. დაამატე 'popcorn' დასაწყისში

// 3. ამოჭერი ნაწილი: 'bananas', 'coffee beans', 'brown rice'

// 4. შეამოწმე groceryList უცვლელი დარჩა თუ არა

// 5. იპოვე 'pasta'-ს ინდექსი
///////////////////////////////////

// მასივები და ფუნქციები

// const flowers = ['peony', 'daffodil', 'marigold'];

// function addFlower(arr) {
//   arr.push('lily');
// }

// addFlower(flowers);

// console.log(flowers);

///////////////////////////////////

// ფუნქციაში განხორციელებული ცვლილებები აისახება გარეთაც.
// const concept = ["arrays", "can", "be", "mutated"];

// function changeArr(arr) {
//   arr[3] = "MUTATED";
// }

// changeArr(concept);

// console.log(concept);
// // ბოლო ელემენტის წაშლა ფუნქციაში
// function removeElement(newArr) {
//   newArr.pop();
// }
// removeElement(concept);
// console.log(concept);

//// Nested Arrays

// const nestedArr = [[1], [2, 3]];
// console.log(nestedArr[1]);

// console.log(nestedArr[1][0]);

//////
// Nested Arrays – ჩადგმული მასივები

// const nestedArr = [[1], [2, 3]];

// console.log(nestedArr[1]);    // Output: [2, 3]
// console.log(nestedArr[1][0]); // Output: 2

// სავარჯიშო
// შექმენი მასივი,  რომელიც შეიცავს 3 ჩადგმულ მასივს.
// პირველი მასივი უნდა შეიცავდეს 1, 2 –ს მეორე 3, 4. და მესამე 5, 6.
// შემდეგ შექმენი ცვლადი, მასში შეინახე შენი მასივიდან წამორებული მნიშვნელობა –  6.
/////////////

// ===============================================
// JS ობიექტები (Objects)
// ===============================================

// ობიექტი არის რთული ტიპის მონაცემი (non-primitive data type), რომელიც
// შეიცავს თვისებებს (properties) და მეთოდებს (methods)
// ობიექტის მონაცემები ორგანიზებულია გასაღები-მნიშვნელობის წყვილებად. key:value
// გასაღების მნიშვნელობა შეიძლება იყოს ნებისმიერი ტიპის მონაცემი, მათ შორის
// ფუნქციები ან სხვა ობიექტები.

// ობიექტის შექმნა ობიექტ ლიტერალით:
// const person = {
//   firstName: "Elizabeth",
//   lastName: "Harmon",
//   age: 22,
//   eyeColor: "Hazel",

// };

// ===============================================
// ობიექტის თვისებების წვდომა
// ===============================================

// წვდომა DOT notation-ით
// console.log(person.lastName);

// წვდომა BRACKET notation-ით
// console.log(person["lastName"]);
// ფრჩხილების აღნიშვნა უნდა გამოვიყენოთ იმ გასაღებებზე წვდომისას, რომლებიც არ წარმოადგენს იდენტიფიკატორის ვალიდურ სახელებს (მაგ., გასაღებები, რომლებიც იწყება რიცხვით ან შეიცავს ინტერვალებს ან სპეციალურ სიმბოლოებს). ასეთ სიტუაციებში ფრჩხილების აღნიშვნის გარეშე, ჩვენი კოდი შეცდომას გამოიტანს.

// let spaceship = {
//   'Fuel Type': 'Turbo Fuel',
//   'Active Duty': true,
//   homePlanet: 'Earth',
//   numCrew: 5
// };
// spaceship['Active Duty'];   // Returns true
// spaceship['Fuel Type'];   // Returns 'Turbo Fuel'
// spaceship['numCrew'];   // Returns 5
// spaceship['!!!!!!!!!!!!!!!'];   // Returns undefined

// //
// სავარჯიშო
// მოცემულია ობიექტი.შექმენით ცვლადი planetArrayდა მიანიჭეთ მას spaceshipობიექტის თვისება.flightPath
// numCrewდა მიანიჭეთ მას ობიექტის თვისება .spaceshipcrewCountspaceshipnumCrew
//  let spaceship = {
//   homePlanet: 'Earth',
//   color: 'silver',
//   Type: 'Turbo Fuel',
//   numCrew: 5,
//   flightPath: ['Venus', 'Mars', 'Saturn']
// };

// ==============================================
// script.js
