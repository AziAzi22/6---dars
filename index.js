// uyga vazifa

// 1 - masala

// Array.prototype.myUnique = function () {
//     let result = []
//     for (const element of this) {
//         if (!result.includes(element)) {
//             result[result.length] = element
//         }
//     }
//     return result
// }
// let prob = [8, 9, 9, 7, 7, 6, 3, 8]
// console.log(prob.myUnique());

// Array.prototype.mySpread = function () {
//     let result = []
//     for (const element of this) {
//         if (Array.isArray(element)) {
//            result.push(...element.mySpread())
//         } else {
//             result.push(element)
//         }
//     }
//     return result
// }
// let L = [3, [4, 3, [11, 12], 0], 9, [5,[[[100]]], 6], 8]
// console.log(L.mySpread());

// class mySortWortLength {
// constructor (arr){
//     this.arr = arr
// }
// sort(){
//         for (let i = 0; i < this.arr.length; i++) {
//            for (let j = 0; j < this.arr.length; j++) {
//            if (this.arr[i].length < this.arr[j].length) {
//             let temp = this.arr[i]
//             this.arr[i] = this.arr[j]
//             this.arr[j] = temp
//            }
//            }
//         }
//         return this.arr
//     }
// }
// let O = new mySortWortLength(["hello", "cool", "winter", "scanning"]);
// console.log(O.sort());

// 2 - masala

// String.prototype.ReverseForString = function () {
//   let result = "";
//   for (let i = this.length - 1; i >= 0; i--) {
//     result += this[i]
//   }
//   return result
// };
// let str = "hello world!  javascript";
// console.log(str.ReverseForString());

// class ReverseForString {
// constructor(str){
// this.str = str
// }
// myReverse(){
//     let result = ""
//     for (let i = this.str.length - 1; i >= 0 ; i--) {
//         result += this.str[i]
//     }
//     return result
// }
// }
// let str = new ReverseForString("hello world!  javascript");
// console.log(str.myReverse());

// 3 - masala

// 1 - misol

// class Person {
//   constructor(name, surname) {
//     this.ism = name;
//     this.familya = surname;
//   }
// }
// Person.prototype.mytoUpperCase = function () {
// return `ismi:${this.ism.toUpperCase()}\nfamilyasi:${this.familya.toUpperCase()}`
// }
// let person = new Person("jony", "qudratov")
// console.log(person.mytoUpperCase());

// 2 - misol

// class Person {
//     static allPerson = []
//     constructor(name, money){
//         this.ism = name,
//         this.puli = money
//         Person.allPerson.push(this)
//     }
// }
// let person1 = new Person("Ali", 100)
// let person2 = new Person("Harry", 320)
// let person3 = new Person("Max", 80)

// Person.prototype.sumMoney = function () {
//     let sum = 0
//     for (const person of Person.allPerson) {
//         sum += person.puli
//     }
//     return sum
// }
// console.log(person1.sumMoney());

// 3 - misol  prototypsiz

// class Person {
//   static allPerson = [];
//   constructor(name, money) {
//     (this.ism = name), (this.puli = money);
//     Person.allPerson.push(this);
//   }
//   static sumMoney() {
//     let sum = 0;
//     for (const person of Person.allPerson) {
//       sum += person.puli;
//     }
//     return sum;
//   }
// }
// let person1 = new Person("Ali", 100);
// let person2 = new Person("Harry", 320);
// let person3 = new Person("Max", 80);
// console.log(Person.sumMoney());

// 4 - masala

// Object.prototype.middle_age = function () {
//   let personAge = [];
//    for (const person of this) {
//     if (person.age !== undefined) {
//       personAge.push(person.age);
//     }
//   }
//   return Math.round(personAge.reduce((a, b) => a + b, 0) / personAge.length);
// };
// const allPeople = [
//   { name: "Valli", age: 33 },
//   { name: "Axel", age: 30 },
//   { name: "Willi", age: 25 },
//   { name: "John", age: 20 },
//   { name: "Tom", age: 18 },
//   { name: "Tim", age: 40 },
// ];
// console.log(allPeople.middle_age());

// class Person {
//   static personAge = [];
//   constructor(name, age) {
//     this.ism = name;
//     this.yosh = age;
//     Person.personAge.push(this);
//   }
//   static middle_age() {
//     let sum = 0;
//     for (const person of Person.personAge) {
//       sum += person.yosh;
//     }
//     return Math.round(sum / Person.personAge.length);
//   }
// }
// const allPeople = [
//   { name: "Valli", age: 33 },
//   { name: "Axel", age: 30 },
//   { name: "Willi", age: 25 },
//   { name: "John", age: 20 },
//   { name: "Tom", age: 18 },
//   { name: "Tim", age: 40 },
// ]
// for (const person of allPeople) {
//     new Person(person.name, person.age)
// }
// console.log(Person.middle_age());

// 5 - masala

// Array.prototype.myConcat = function () {
//   let result = [...this];
//   for (const arr of arguments) {
//     result.push(...arr);
//   }
//   return result;
// };
// let a = [1, 2, 3, 4];
// let b = [5, 6, 7, 8];
// console.log(a.myConcat(b));

// class MyConcat  {
//     static concat_arrays (...arrays) {
//     let result = []
//     for (const arr of arrays) {
//         result.push(...arr)
//     }
//     return result
// }
// }
// let a = [1, 2, 3, 4];
// let b = [5, 6, 7, 8];
// console.log(MyConcat.concat_arrays(a, b));
// let w = [9, 10, 11, 12];
// let z = [13, 14, 15, 16];
// console.log(MyConcat.concat_arrays(w, z));

// 6 - masala

// let object = {
//         name: "John",
//         age: 30,
//         city: "New York"
//     }
// Object.prototype.keys_in_object = function () {
//     let result = Object.keys(this)
//     return result
// }
// console.log(object.keys_in_object());
// let object1 = {
//     surname: "Son",
//     money: 20,
//     kg: "78kg"
// }
// console.log(object1.keys_in_object());

// class Keys_in_object {
//    static keys_in_object (obj){
//     let result = []
//     for (const key in obj) {
//        result.push(key)
//     }
//         return result
//     }
// }
// let object = {
//         name: "John",
//         age: 30,
//         city: "New York"
//     }
// let object1 = {
//     surname: "Son",
//     money: 20,
//     kg: "78kg"
// }
// console.log(Keys_in_object.keys_in_object(object));
// console.log(Keys_in_object.keys_in_object(object1));

// 7 - masala

// let object = {
//   name: "Holms",
//   place_of_birth: "England",
//   proffession: "Detective",
// };
// Object.prototype.qoshish = function (key, value) {
//   this[key] = value;
//   return this;
// };
// Object.prototype.ochirish = function (key) {
//   delete this[key];
//   return this;
// }
// console.log(object.ochirish("proffession"));
// console.log(object.qoshish("age", 30));

// let object = {
//   name: "Holms",
//   place_of_birth: "England",
//   proffession: "Detective",
// };
// Object.prototype.mymetod = function (action, key, value) {
//   if (action === "qoshish") {
//     this[key] = value
//     return this
//   }else if (action === "ochirish") {
//     delete this[key]
//     return this
//   }else {
//     return this
//   }
// }
// console.log(object.mymetod("qoshish", "age", 30));
// console.log(object.mymetod("ochirish", "name"));

// class MyMetod {
//   constructor(obj = {}) {
//     for (let key in obj) {
//       if (obj.hasOwnProperty(key)) {
//         this[key] = obj[key];
//       }
//     }
//   }
//   qoshish(key, value) {
//     this[key] = value;
//     return this;
//   }
//   ochirish(key) {
//     delete this[key];
//     return this;
//   }
// }
// let object = new MyMetod({
//   name: "Holms",
//   place_of_birth: "England",
//   proffession: "Detective",
// });
// console.log(object.qoshish("age", 30));
// console.log(object.ochirish("name"));

// 8 - masala

// String.prototype.my_sort_for_string = function () {
//   let result = ""
//   const letters = "qwertyuiopasdfghjklzxcvbnm"
//   for (let i = 0; i < this.length; i++) {
//    if (letters.includes(this[i].toLowerCase()) || this[i] === " ") {
//     result += this[i]
//    }
//   }
//   return result
// }
// let str = "Hell0o w0or5d1! Back#end9( /100Node.j7s"
// console.log(str.my_sort_for_string());

// class My_sort_for_string {
//   static my_sort_for_string (str) {
//     let result = ""
//     const letters = "qwertyuiopasdfghjklzxcvbnm"
//     for (let i = 0; i < str.length; i++) {
//      if (letters.includes(str[i].toLowerCase()) || str[i] === " ") {
//       result += str[i]
//      }
//     }
//     return result
//   }
// }
// console.log(My_sort_for_string.my_sort_for_string("okt9obe37r t3el3e3gra1m {{tir{e{;;x"))

// 9 - masala

// Array.prototype.myMetod = function () {
//   let toq = [];
//   let juft = [];
//   let zero = [];
//   for (const element of this) {
//     if (Math.round(Math.abs(element)) === 0) {
//       zero.push(Math.round(Math.abs(element)));
//     } else if (Math.round(Math.abs(element)) % 2 === 0) {
//       juft.push(Math.round(Math.abs(element)));
//     } else {
//       toq.push(Math.round(Math.abs(element)));
//     }
//   }
//   return `juftlar: ${juft} toqlar: ${toq}` + ` nol: ${zero}`;
// };
// let x = [0.99, -7.3, -0.34567, 99.99, 0.991, 4.33];
// console.log(x.myMetod());

// class bilan

// class Mymetod {
//   static arraydan_juftlarni_olish(arr) {
//     let juft = [];
//     for (const element of arr) {
//       if (
//         Math.round(Math.abs(element)) % 2 === 0 &&
//         Math.round(Math.abs(element)) !== 0
//       ) {
//         juft.push(Math.round(Math.abs(element)));
//       }
//     }
//     return juft;
//   }
//   static arraydan_toqlarni_olish(arr) {
//     let toq = [];
//     for (const element of arr) {
//       if (
//         Math.round(Math.abs(element)) % 2 === 1 &&
//         Math.round(Math.abs(element)) !== 0
//       ) {
//         toq.push(Math.round(Math.abs(element)));
//       }
//     }
//     return toq;
//   }
//   static arraydagi_nolni_olish(arr) {
//     let zero = [];
//     for (const element of arr) {
//       if (Math.round(Math.abs(element)) === 0) {
//         zero.push(Math.round(Math.abs(element)));
//       }
//     }
//     return zero;
//   }
// }
// console.log(Mymetod.arraydan_juftlarni_olish([0.99, -7.3, -0.34567, 99.99, 0.991, 4.33]) );
// console.log(Mymetod.arraydan_toqlarni_olish([0.99, -7.3, -0.34567, 99.99, 0.991, 4.33]));
// console.log(Mymetod.arraydagi_nolni_olish([0.99, -7.3, -0.34567, 99.99, 0.991, 4.33]));

// 10 - masala

// prototype //

// Object.prototype.reverse_key_value = function () {
//   let result = {}
//   for (const key in this) {
//       if (this.hasOwnProperty(key)) {
//         result[this[key]] = key
//     }
//   }
//   return result
// }
// let object = {
//   name: "John",
//   age: 30,
//   city: "New York"
// }
// console.log(object.reverse_key_value());
// let x = {
//   surname: "Son",
//   money: 20,
//   kg: "78kg"
// }
// console.log(x.reverse_key_value());

// class MyMetodForObject {
//   static reverse_key_value(obj) {
//     let result = {};
//     for (const key in obj) {
//       if (obj.hasOwnProperty(key)) {
//         let newKey = obj[key];
//         let z = 1;
//         while (result.hasOwnProperty(newKey)) {
//           newKey = `${obj[key]}_${z++}`;
//         }
//         result[newKey] = key;
//       }
//     }
//     return result;
//   }
// }
// let object = {
//   name: "John",
//   age: 30,
//   city: "New York",
// };
// let x = {
//   surname: "Son",
//   money: 20,
//   kg: "78kg",
//   bagaj:"78kg"
// };
// console.log(MyMetodForObject.reverse_key_value(object));
// console.log(MyMetodForObject.reverse_key_value(x));
