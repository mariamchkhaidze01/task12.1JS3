// //  1. დაწერეთ ფუნქცია რომელსაც გადასცემ ორ რიცხვს (m,n)
// //  და დააბრუნებს რომელიც მეტია იმ რიცხვს , თუ რიცხვები ტოლია დააბრუნებს 0 -ს

// // function find1(m, n) {
// //     if (m > n) {
// //         return m;
// //     }
// //     else if (n > m) {
// //         return n;
// //     }
// //     else {
// //         return 0;
// //     }
// // }
// // console.log(find1(4, 5))

// // 2. დაწერეთ ფუნქცია რომელსაც გადასცემთ ორ ცვლადს(რიცხვს), დააბრუნეთ რიცხვების ჯამი

// // function variable (m,n)
// // {
// // return m+n
// // }
// // console.log (variable(4,5))

// // 3. დაწერეთ ფუნქცია რომელიც დააბეჭდავს თქვენ სახელს და გვარს ( ფუნქციას არ აქვს პარამეტრი)


// // function logIn()
// // {
// //     console.log ("Mariam Chkhaidze")
// // }
// // logIn()

// // 4.დაწერეთ ფუნქცია ორი პარამეტრით : firstname და lastname დააბრუნეთ სრული სახელი და დაბეჭდეთ 
// // ( ფუნქცია აბრუნებს სრულ სახელს და ფუნქციის გარეთ ბეჭდავთ)

// // function logIn( firstName, lastName)
// // {
// //     return firstName+" "+ lastName
// // }
// // console.log (logIn ("Mariam", "Chkhaidze"))

// // 5. Დაწერეთ ფუნქცია რომელსაც გადასცემთ ერთ რიცხვს (n) და ფუნქციამ უნდა დააბრუნოს 1 დან ამ რიცხვამდე  
// // (n-მდე) რიცხვების ნამრავლი ( ანუ თუ რიცხვი არის 3 ფუნქციამ უნდა დააბრუნოს 1*2*3 -ის მნიშვნელობა, დაგჭირდებათ 
// //     ახალი ცვლადის გამოცხადება ფუნქციის შიგნით რომელსაც
// //      მიანიჭებთ ნამრავლის მნიშვნელობას. Პ.ს. გამოიყენეთ თქვენთვის სასურველი ციკლი)

// // function number(n) {
// //     let result = 1
// //     for (let i = 1; i<=n; i++) {
// //         result = result * i
        
// //     }
// //     return result
// // }
// // console.log(number(2))

// // შემდეგი დავალებებისთვის გამოიყენეთ :ობიექტი student - 
// // რომელსაც აქვს შემდეგი properties: firstName, lastName, age, scores (scores არის შემდეგი რიცხვების მასივი: 4,7,5,3,2) 
// // და მეთოდი fullName რომელიც აბრუნებს სტუდენტის სრულ სახელს ( ობიექტი შეიცავს მეთოდს, ცალკე ფუნქციად არ უნდა დაწეროთ ) 

// // 6. დაბეჭდეთ  სტუდენტის სრული სახელი და ასაკი (სახელი+გვარი+ასაკი  გამოიყენეთ student ობიექტის მეთოდი)

// let student = {
// firstName : "Mariam",
// lastName :"Chkhaidze",
// age :26,
// scores: [4,7,5,3,2],

//  fullName:  function(){
//  return this.firstName +" "+ this.lastName;}

// } ;
// // console.log (student.fullName() + " " + student.age)

// // 7. Დაწერეთ ფუნქცია რომელსაც გადასცემთ სტუდენტის ქულებს ( scores) და ფუნქცია დააბრუნებს  ქულების ჯამს

// // function scoresSum(scores) {
// //     let sum = 0
// //     for (let i = 0; i < scores.length; i++) {
// //         sum = sum + scores[i];
// //     }

// //     return sum;
// // }

// // console.log(scoresSum(student.scores));

// // 8. დაბეჭდეთ სტუდენტის სახელი და ასაკი ცალცალკე(ფუნქციისა და მეთოდის გარეშე)


// console.log (student.firstName)
// console.log (student.age)

