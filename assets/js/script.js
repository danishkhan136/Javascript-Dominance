// design Pattern

// Module Pattern

// Module pattern ek design pattern  hai jisme hum apna code ek self executing function (IIFE) ke andar likhte hain, taki variable 
// aur function private rahen

// Iske andar se hum sirf wahi cheezain retrun karte hain jo bahar use karni hai

// Is pattern ka main faida hai data hiding (ensapsultion)aur clean sturcture hai, taaki code secure, resuable, and manageable 
// bana sake


// design--> a way to write a code

// IIFE--> (Immediately Invoked Function Expression)
// let function(){

// }(); iife function

//let bankbalance =12000 here it is public variable
// let Bank = (function () {
//     let bankbalance = 12000; // here it is private variable
//     //if we not want to change value we make it const

//     //use cases
//     //access the value and change the value

//     function checkBalance() {
//         console.log(bankbalance);
//     }

//     function setBalance(val) {
//         bankbalance = val;
//     }

//     function withdraw(val) {
//         if (val <= bankbalance) {
//             bankbalance -= val;
//             console.log(bankbalance);
//         }
//     }

//     // any thing you return here will go out and saved in Bank
//     return {
//         checkBalance,
//         setBalance,
//         withdraw,
//     };
//     //here now bank get an object;
// })();

// interstingly everything is in the iife fuction so we can not access any single thing because every thing is private

// this design pattern help you to build private things which you dont want any one to access outside the class


//now Bank get an object by return in side the iife function so bank became object of this iife function 
//so now we can access all function inside iife

// Bank.checkBalance()
// Bank.withdraw(12000);


//Revealling Design Pattern
//Revealling module pattern is very similar to module pattern


// iife
// let Bank = (function () {
//     let bankbalance = 12000;




//     function checkBalance() {
//         console.log(bankbalance);
//     }

//     function setBalance(val) {
//         bankbalance = val;
//     }

//     function withdraw(val) {
//         if (val <= bankbalance) {
//             bankbalance -= val;
//             console.log(bankbalance);
//         }
//     }


//     return {
//         check: checkBalance,
//         set: setBalance,
//         draw: withdraw,
//         //only difference in module pattern and revealling module pattern is you can set name in revealling module pattern
//     };

// })();

// Bank.set(50000);
// Bank.check();


// Factory Function Pattern
// ek function banate ho jo objects create karta hai (factory = object banane ki machine)

// Factory Function Pattern ek aisa design pattern hai jisme hum ek simple function likhte hain jo naye objects banakar return 
// karta hai, bina class ya new keyword use kiya.

// Is pattern ka main idea hai -> object creation ko ek function ke through control karna.

// Har baar jab tum factory function call karte ho, tumhe ek naya

// function createProduct(name, price) {
//     let stock = 10;
//     return {
//         name,
//         price,
//         checkStock(){
//             console.log(stock);
//         },

//         buy(qty) {
//             if (qty <= stock) {
//                 stock -= qty;
//                 console.log(`${qty} pieces booked - ${stock} piece left.`);
//             }
//             else {
//                 console.error(`out of stock we only have ${stock} in stock .`);
//             }
//             // if need more piece make and function which book order for future when stock comes we give all piece delivery at 
//             // that time either for now we not give them a any single piece
//         },

//         refill(qty) {
//             stock += qty;
//             console.log(`refill the stock - ${stock} pieces now.`)
//         },
//     };
// }

// let samsung = createProduct("samsung", 75252);
// let iphone = createProduct("iphone", 75252);


//Observer Pattern

// class YoutubeChannel {
//     constructor(name) {
//         this.subscribers = [];
//         this.name = name;
//     }

//     subscribe(user) {
//         this.subscribers.push(user);
//         user.update(`You have subscribed the channel.`);
//     }
//     unsubscribe(user) {
//         this.subscribers = this.subscribers.filter((sub) => sub !== user);
//         user.update(`You have un-subscribed the channel.`);
//     }
//     notify(message) {
//         this.subscribers.forEach((sub) => sub.update(message));
//     }
// }

// class User {
//     constructor(name) {
//         this.name = name;
//     }

//     update(data) {
//         console.log(`${this.name} ${data}`);
//     }
// }

// let channel1 = new YoutubeChannel("techriv");
// let user1 = new User("Danish khan");
// let user2 = new User("wajahat khan");
// let user3 = new User("Mazz khan");



// channel1.subscribe(user1);
// channel1.subscribe(user2);
// channel1.subscribe(user3);

// channel1.notify(`New Task Arrived on ${channel1.name}.`);


//Observer Pattern with private variable

// class YoutubeChannel {
//     // 1. Private variables ko class ke start mein declare karna zaroori hai
//     #subscribers = [];
//     #name;

//     constructor(name) {
//         this.#name = name;
//     }

//     // 2. Channel ka naam bahar se read karne ke liye Getter
//     get name() {
//         return this.#name;
//     }

//     subscribe(user) {
//         this.#subscribers.push(user);
//         // Yahan user.name asal mein User  class ka 'get name()' chala raha hai
//         user.update(`${user.name} You have subscribed the channel.`);
//     }

//     unsubscribe(user) {
//         this.#subscribers = this.#subscribers.filter((sub) => sub !== user);
//         user.update(`${user.name} You have un-subscribed the channel.`);
//     }

//     notify(message) {
//         this.#subscribers.forEach((sub) => sub.update(message));
//     }
// }

// class User {
//     // 3. User ka naam bhi private kar diya
//     #name;

//     constructor(name) {
//         this.#name = name;
//     }

//     // 4. User ka naam bahar se read karne ke liye Getter
//     get name() {
//         return this.#name;
//     }

//     update(data) {
//         // Class ke andar hum direct private variable #name use kar sakte hain
//         console.log(`${this.#name} ${data}`);
//     }
// }

// // === Testing the Code ===

// let channel1 = new YoutubeChannel("techriv");

// let user1 = new User("Danish khan");
// console.log(user1.name);
// let user2 = new User("wajahat khan");
// console.log(user2.name);
// let user3 = new User("Mazz khan");
// console.log(user3.name);

// channel1.subscribe(user1);
// channel1.subscribe(user2);
// channel1.subscribe(user3);

// // Yahan channel1.name asal mein YoutubeChannel class ka 'get name()' chala raha hai
// channel1.notify(`New Task Arrived on ${channel1.name}.`);

// channel1.unsubscribe(user3);

//PERFORMANCE OPTIMIZATION 

//Debouncing
// aap koi action kar rahe hoo aur aap ya nahi chaahte har actionpe kuch hoo,
// jab bhi mera actions ka beech ma koi specfic gap aajaye to fir reaction perform ho.

// function debounce(fnc, delay,) {
//     let timer;
//     return function (...args) {//yaha ya rest kar raha ya js ma mean collect kar raha hai
//         clearTimeout(timer);
//         timer = setTimeout(()=> {
//             fnc(...args);//yaha yaa 
//         }, delay);
//     }

// }


// document.querySelector("input").addEventListener("input", function debounce(fnc, delay) {
//     let timer;
//     return function (...args) {
//         clearTimeout(timer);
//         timer = setTimeout(function () {
//             fnc(...args);
//         }, delay);
//     }

// }
// );
//ya kam pecha backend pa horaha hAI JO HUMA NAZAR NAHI A raha

// document.querySelector("input").addEventListener("input", debounce(function (dets) {
//     console.log(dets)
// }, 1000)
// );


//     return function (...args) {
//         clearTimeout(timer);
//         timer = setTimeout(function () {
//             fnc(...args);
//         }, delay);
//     }

// }
// );
// debounce na  apna inner ko return kar dia hai ais lia hum inner function maa ards get kar raha hain 

// the real work of debounce

// function debounce(fnc, delay,) {
//     let timer;
//     return function (...args) {//yaha ya rest kar raha ya js ma mean collect kar raha hai
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             fnc(...args);//yaha yaa spread kar raha mean kisi bhi kam ka lia wapis bage raha hai chaha print ya kisi aur kam 
//         }, delay);
//     }

// }

// document.querySelector("input").addEventListener("input", debounce(function (dets) {
//     console.log(dets)
// }, 1000)
// );

// ya meri delay ki value mana eventlistener ma dii wuhan sa wo debounce function ka pas gai debounce function return hua aus na delay ki value ko return function ko de dia


// Isko aise samjhein:

// Browser ne input event bheja.

// ...args ne ek delivery boy ka kaam kiya. Usne wo event pakda.

// Aur aapke function ko wohi event de diya jisko aapne dets ka naam diya hua hai.

// Toh technically: ...args = dets hi hai is specific case mein.

// Aapne bilkul sahi concept catch kiya hai!



// debounce -> ek delay bataaoge tum utna delay jab bhi aayega action ka reaction milega


// throttle -> joo time doo autna time ka interval ka bad chalunga phir autna time dubara intinzar kara gaa phir ya asi tara 
// repeat hota reha gaa jab tak tum ko bhi task tum 
// perform kar raha hoo mean tumara task ki duration maa har autha tum har given time stamp guzarna ka bad ya function dubara 
// dubara chala gaa 
// exp:task duration 1 mint and time stamp 2 second to ya throttle aus given functiion ko har 2 second ma chalai gaa 1 mint tak


// function throttle(fnc, delay) {
//     let timer = 0;
//     return function (...args) {
//         let now = Date.now();       
//         if (now - timer >= delay) {
//         // ex firw 17000000-0>=3000 =>17000000 true instant on fw 
//         // -> secw 17001000-17000000>=3000 => 1000>=3000 False so timer remain same 17000000 because we not go in if function 
//         // -> thiw 17002000-17000000>=3000 => 2000>=3000 False so timer remain same 17000000 because we not go in if function 
//         // -> fouw 17003000-17000000>=3000 => 3000>=3000 ture ab change hoga timer to 17003000 kune ab hum function ka andar 
//         //    gaya hain
//         // -> fivw 17004000-17003000>=3000 => 1000>=3000 False so timer remain same 17003000 because we not go in if function
//             timer = now;
//             // firw timer = 17000000 -> secw timer = 17000000 sw -> thiw timer = 17000000 
//             // -> fouw timer = 17003000 -> fivw timer = 17003000

//             fnc(...args);
//         }
//     }
// }

// document.querySelector("input").addEventListener("input", throttle((dets) => {
//     console.log(dets);
// }, 3000));


// let imgs = document.querySelectorAll("img");

// const observer = new IntersectionObserver(
//     function (entries, observer) {
//         entries.forEach(function (entry) {
//             if (entry.isIntersecting) {
//                 const img = entry.target;
//                 img.src = img.dataset.src;
//                 img.classList.add("loaded",);
//                 observer.unobserve(img);
//             }
//         })
//     },
//     {
//         root: null,
//         threshold: 0.1,
//     }
// );

// imgs.forEach(function (img) {
//     observer.observe(img);
// })


// Code Splitting with Dynamic Data (INTRO LEVEL)

// const btn = document.querySelector("button");

// btn.addEventListener("click", async function () {
//     let heavy = await import("./heavy.js");

//     heavy.veryheavy();
// })



// <!-- Avoiding Unnecessary reflows and repaints -->

// const ul =document.querySelector("ul");

// for(let i=0;i<100;i++){
//     const li = document.createElement("li");
//     li.textContent=i;
//     ul.appendChild(li);
// }

// const space = document.createDocumentFragment();

// // for(let i=0;i<100;i++){
// //     const li = document.createElement("li");
// //     li.textContent=i;
// //     space.appendChild(li);
// // }

// ul.appendChild(space);


//Memory leaks : Timers,Event listeners

// let count = 0;
// const int = setInterval(()=>{
//     if(count<10){
//         count++
//         console.log(count);
//     }
//     else{
//         clearInterval(int);
//         console.log("finished");
//     }
// },500)


//DOM ka code aur logic ka code alag rehna chaiya this is called Seperation of Concerns

// const btn = document.querySelectour("button");
// const ul = document.querySelector("ul")

// function add(n1,n2){

//     return n1 + n2;

// }//Seperation of Concerns Logic


// btn.addEventListener("click",function(){
//     const num1=Math.floor(Math.random() * 10);
//     const num2=Math.floor(Math.random() * 10);
//     let result = add(num1+num2);
//     let li = document.createElement("li");
//     li.textContent=result;
//     ul.appendChild(li);
// })//Seperation of Concerns DOM




// Customs utilities

// CUSTOM MAP FUNCTION

//map -> ek array ke top pe chalta hai and us array ke sabhi members us map function ke andar aate hai and map function ek naya array return karta hai and us naye array mein jo bhi map ne return kiya hoga wahi placed hota hai

// const arr = [1,2,3,4,5];

// function myMap (arr,callback){
//     let newarr = [];
//     for (let i = 0;i < arr.lenght; i++){
//         newarr.push(callback(arr[i],i,arr));
//     }
//     return newarr;
// }

// // let ans = myMap([1,2,3,4],(num) => num * 2);
// // console.log(ans);

// let ans = myMap(arr , function (val) {
//     return val * 2;
// })



// SHALLOW COPY AND DEEP COPY

// let obj = {
//     name: "Danish",
//     age : 23
// }

// let obj2 = obj;

// obj(a) jab ap na ais ka copy bana ka lia ais ko obj2(b) ma save to kia lakin bajai aus ki copy bana kaa obj2(b) (a) 
// ki taraf point karna laga

// (b) ka pas khud ki koi value nahi hai jab bhi (b) bol raha hain to b bhi (a) ki value ko point kar raha hai abhi

// console.log(obj);
// console.log(obj2);

// obj2.name="wajahat";

// console.log(obj);
// console.log(obj2);

// object are reference type they never do a real copy they make a reference copy

// ACTUAL WAY TO MAKE COPY OF THE OBJECT

// let obj = {
//     name: "Danish",
//     age : 23
// }

// var obj2={...obj}

// obj2.name="wajahat";

// console.log(obj);
// console.log(obj2);


// NESTED COPY

// var obj ={
//     name : "Danish",
//     age : 23,

//     social : {
        
//         facebook : {

//             ac1: "someone1@gmial.com",
//             ac2: "someone2@gmail.com"

//         },

//         twitter : {

//             free : {

//                 ac1: "someone1@gmial.com",

//             },
//             paid : {

//                 ac1: "someone1@gmial.com",

//             }


//         }
//     }
// }

// var obj2 = {...obj}

// console.log(obj);
// console.log(obj2);

// obj2.social.facebook.ac1 = "somewhere@gmail.com";

// console.log(obj.social.facebook.ac1);
// console.log(obj2.social.facebook.ac1);

// it get confuse in nested object and do pointing to obj(a) reference and this is called shallow copy 

// shallow copy hota hai jab aap kisi object ko copy karein with Object.assign ke through ya fir sperad operator ka through ,
// in dono hi cases mein top level props to copy ho jaati hai par kisi bhi nested object ki properties copy hone ji jagah
// fir se reference pass kar deti hai



// DEEP COPY

//Method 1

// var obj ={
//     name : "Danish",
//     age : 23,

//     social : {
        
//         facebook : {

//             ac1: "someone1@gmial.com",
//             ac2: "someone2@gmail.com"

//         },

//         twitter : {

//             free : {

//                 ac1: "someone1@gmial.com",

//             },
//             paid : {

//                 ac1: "someone1@gmial.com",

//             }


//         }
//     }
// }

// var b = JSON.parse(JSON.stringify(obj))

// b.social.facebook.ac1 = "somewhere2@gmail.com"

// console.log(obj.social.facebook.ac1);
// console.log(b.social.facebook.ac1);

//because it become string so it can not be reference and it became premitive

//Method 2 

// DEEP COPY THROUGH RECURRSION

// var userinfo ={
//     name : "Danish",
//     age : 23,

//     social : {
        
//         facebook : {

//             ac1: "someone1@gmial.com",
//             ac2: "someone2@gmail.com"

//         },

//         twitter : {

//             free : {

//                 ac1: "someone1@gmial.com",

//             },
//             paid : {

//                 ac1: "someone1@gmial.com",

//             }


//         }
//     }
// }

// function makeDeepCopy(obj){
//     if (typeof obj !== 'object' || obj === null){
//         return obj
//     }

//     var copiedval = Array.isArray(obj) ? [] : {};
//     var keys = Object.keys(obj);

//     for(var i = 0; i<keys.length; i++){
//         copiedval[keys[i]]= makeDeepCopy(obj[keys[i]]);
//     }

//     return copiedval;
// }

// var copy = makeDeepCopy(userinfo)


// Call Stack (Execution Stack)

// JS single-threaded hai --> ek time par ek hi kaam karta hai // ais ko tum synchronous bhi keh sakta hoo
// Jab tum function call karte ho --> wo stack ke top pe chala jata hai.
//Function complete hone ke baad stack se nikal  jata hai (pop ho jata hai).

// function a(){
//     console.log("a");
// }
// function b(){
//     a();
//     console.log("b");
// }
// function c(){
//     b();
//     console.log("c");
// }
// c();


// WEB APIS
// console setInterval setTimeout alert prompt
// JS ka part nahi hota hai

// JS ka kuch function Browser ki taraf sa milta hain
// aun function ko ham web API ketha hain


// EVENT LOOP


// The Event Loop is a built-in mechanism in JavaScript that allows it to perform non-blocking, asynchronous 
// operations despite being single-threaded.

// Because JavaScript can only execute one piece of code at a time, the Event Loop acts like a traffic controller. It 
// constantly monitors the Call Stack and the Callback Queues, pushing waiting asynchronous tasks onto the Call Stack only 
// when the stack is completely empty.


// How the Event Loop Works (The 4 Key Parts)

// To understand the Event Loop, it helps to know the four main pieces working together behind the scenes:

// 1. Call Stack: Where JavaScript executes code line by line (Last-In, First-Out). Only one function runs here at a time.

// 2. Web APIs (or Node APIs): Browser/environment features (like setTimeout, fetch, or DOM events) that handle time-consuming 
// tasks in the background so the Call Stack doesn't freeze.

// 3. Queues: Holding areas for callbacks ready to run once the background task finishes. There are two main types:
// 	• Microtask Queue (High Priority): Holds Promises (.then, .catch, async/await) and queueMicrotask.
// 	• Macrotask / Callback Queue (Normal Priority): Holds setTimeout, setInterval, and UI events.

// 4. The Event Loop: The continuous loop that checks: "Is the Call Stack empty?" If yes, it empties the Microtask Queue first, 
// then moves tasks from the Macrotask Queue into the Call Stack one by one.

// console.log("1. Start");

// setTimeout(() => {
//   console.log("2. Timeout (Macrotask)");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("3. Promise (Microtask)");
// });

// console.log("4. End");



// Step-by-Step Execution

// • Step 1: console.log("1. Start") enters the Call Stack, prints immediately, and leaves.

// • Step 2: setTimeout enters the Call Stack. Its 0ms timer is handed off to the Web APIs. Even with 0ms, its callback 
// is placed in the Macrotask Queue to wait.

// • Step 3: Promise.resolve().then(...) runs. Because it is a Promise, its callback goes straight into the 
// high-priority Microtask Queue.

// • Step 4: console.log("4. End") enters the Call Stack, prints immediately, and leaves.

// • Step 5 (Event Loop takes over): The Call Stack is now empty. The Event Loop checks the Microtask Queue first, moves the 
// Promise callback to the Call Stack, and prints 3. Promise (Microtask).

// • Step 6: With both the Call Stack and Microtask Queue empty, the Event Loop finally moves the setTimeout callback from the 
// Macrotask Queue to the Call Stack, printing 2. Timeout (Macrotask).