//  მთავარ კონტენტზე გადასვლა
// Google Classroom
// Classroom
// BTU- Mentorship program
// Front-End Development
// 12 ლექცია
// Nino Sopoian
// •
// 22 სექ

// arrayMethods.js
// JavaScript

// script.js
// JavaScript
// კლასის კომენტარები

// კლასზე კომენტარის დამატება… 

 // // .slice() მეთოდი — მასივის ნაწილის ასაღებად ორიგინალის შეცვლის გარეშე
// // ქმნის ახალ მასივს (shallow copy), ორიგინალი უცვლელია

// // სინტაქსი:
// // array.slice(start, end)
// // start – საიდან იწყება  (არასავალდებულო, default 0)
// // end   – სად მთავრდება
// // უარყოფითი ინდექსი ითვლება ბოლოსიდან (-1 ბოლო, -2 ბოლოს წინა ...)

// // მაგალითი 1: ორი არგუმენტით 
// const weekDays = [
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
//   "Sunday",
// ];
// const outOfOffice = weekDays.slice(1, 4); // index 1..3
// console.log(outOfOffice); // ['Tuesday', 'Wednesday', 'Thursday']

// // მაგალითი 2: ერთი არგუმენტით
// const weekend = weekDays.slice(4); // index 4-დან ბოლომდე
// console.log(weekend); // ['Friday', 'Saturday', 'Sunday']

// // მაგალითი 3: არგუმენტების გარეშე
// const copyOfWeek = weekDays.slice(); // სრული ასლი
// console.log(copyOfWeek); // ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

// // მაგალითი 4: უარყოფითი ინდექსები
// const lastTwo = weekDays.slice(-2); // ბოლო ორი ელემენტი
// console.log(lastTwo); // ['Saturday','Sunday']

// const fruits = [
//   "Apple",
//   "Banana",
//   "Cherry",
//   "Date",
//   "Elderberry",
//   "Fig",
//   "Grape",
// ];
// const selectedFruits = fruits.slice(-3, -1); // ['Elderberry','Fig']
// console.log(selectedFruits);

// // ბოლოსი ელემენტის ამოღება
// const last1 = fruits[fruits.length - 1];
// const last2 = fruits.slice(-1)[0];
// console.log(last1, last2); // ორივე  'Grape'

// // .slice() vs .splice()
// // slice → არ ცვლის ორიგინალს, აბრუნებს ახალ მასივს
// // splice → ცვლის ორიგინალს, აბრუნებს წაშლილ ელემენტებს
// let arr = [1, 2, 3, 4];
// console.log(arr.slice(1, 3)); // [2,3] ორიგინალი უცვლელი
// console.log(arr.splice(1, 2)); // [2,3] ორიგინალი შეცვლილია -> [1,4]

// // დასკვნა:
// // .slice() – გამოიყენე ასლის ან ნაწილის ასაღებად (non-destructive)
// // .splice() – გამოიყენე წაშლა/ჩანაცვლება/დამატებისთვის (destructive)

// // –––––––––––––––––––––––––––––––––––––––––––––––––––––
// // .concat() მეთოდი — რამდენიმე მასივის გაერთიანება
// // ქმნის ახალ მასივს ყველა ელემენტით, ორიგინალი უცვლელია (non-destructive)

// // სინტაქსი:
// // array1.concat(array2, array3, ...)

// const arr1 = [1, 2];
// const arr2 = [3, 4];
// const combined = arr1.concat(arr2);
// console.log(combined); // [1,2,3,4]
// console.log(arr1); // [1,2] — უცვლელი

// //
// // ------------------------------------------------------------------------

// // .includes() მეთოდი — ცვლის ელემენტის არსებობის შემოწმებას
// // აბრუნებს true ან false

// // სინტაქსი:
// // array.includes(element)

// const fruits = ["Apple", "Banana", "Cherry"];
// console.log(fruits.includes("Banana")); // true
// console.log(fruits.includes("Mango")); // false
// // ------------------------------------------------------------------------
// // .filter() მეთოდი — მასივში არსებული ელემენტებიდან ახორციელებს ფილტრაციას
// // აბრუნებს ახალ მასივს მხოლოდ იმ ელემენტებით, რომლებიც გადიან პირობას (callback function)
// // ორიგინალი მასივი უცვლელია (non-destructive)

// // სინტაქსი:
// // array.filter(callback)
// // callback – ფუნქცია, რომელიც იღებს ელემენტს, ინდექსს და მასივს

// const numbers = [1, 2, 3, 4, 5, 6];
// const evenNumbers = numbers.filter((num) => num % 2 === 0);
// console.log(evenNumbers); // [2,4,6]
// console.log(numbers); // [1,2,3,4,5,6] — უცვლელი

// // ------------------------------------------------------------------------

// // .map() მეთოდი — ახალი მასივი შექმნა, ყველა ელემენტის ტრანსფორმაციით
// // ორიგინალი უცვლელია (non-destructive)

// // სინტაქსი:
// // array.map(callback)
// // callback იღებს ელემენტს, ინდექსს, მასივს

// const nums = [1, 2, 3];
// const doubled = nums.map((n) => n * 2);
// console.log(doubled); // [2,4,6]
// console.log(nums); // [1,2,3] — უცვლელი

// //
// // ------------------------------------------------------------------------

// // .join() მეთოდი — მასივის ელემენტების შეერთება სტრინგში
// // ორიგინალი მასივი უცვლელია (non-destructive)

// // სინტაქსი:
// // array.join(separator)
// // separator – ელემენტების გამოყოფის სიგნალი (default ",")

// const words = ["Hello", "World"];
// console.log(words.join(" ")); // 'Hello World'
// console.log(words.join("-")); // 'Hello-World'

// // ------------------------------------------------------------------------

// // .sort() მეთოდი — მასივის ელემენტების დალაგება
// // ასო-ან რიცხვების მიხედვით; ცვლის ორიგინალს (destructive)

// // სინტაქსი:
// // array.sort([compareFunction])
// // compareFunction არავალისებადი; რიცხვების სორტისთვის აუცილებელია

// const letters = ["b", "c", "a", "d"];
// letters.sort();
// console.log(letters); // ['a','b','c','d']

// const numbers2 = [10, 2, 5, 1];
// // ცუდად მუშაობს მარტო sort() რიცხვებზე
// numbers2.sort();
// console.log(numbers2); // [1,10,2,5] — არასწორი

// // სწორად რიცხვებზე:
// numbers2.sort((a, b) => a - b);
// console.log(numbers2); // [1,2,5,10]
// arrayMethods.js
// ნაჩვენებია arrayMethods.js