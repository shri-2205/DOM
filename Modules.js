/*
    1) Import & Export
    2) Export
        (i) Named Export
        (ii) Default Export

        1) Named Export:
            Named exports are useful to export several values.
        During the import, it is mandatoru to use the same 
        name of the corresponding object.

        2) Default Export:
            Default exports are useful to export only a single object,
        function, variable. During the import, we can use any
        name to import.
*/
//Named Export
//E.g:1
// console.log("Eg:1");
// import{MyName, MyAddress, MyMail} from"./Info.js";
// console.log("Name :"+MyName);
// console.log("Address :"+MyAddress);
// console.log("MyMail :",MyMail);

//E.g:2
// console.log("Eg:2");
// import{Myname, Myaddress, Mymail}from"./Info.js";
// console.log("Name:",Myname);
// console.log("Address:",Myaddress);
// console.log("MyMail:",Mymail);

//Default Export
//E.g:3
// console.log("Eg:3");
// import userData from "./Info.js";
// console.log(userData);

// userData.forEach((data)=>{
//     console.log(data);
// });

//E.g:4
// console.log("Eg:4");
// import Datas from "./Info.js";
// console.log(Datas);

// let result = Datas.map((datas)=>{  //ஒவ்வொரு array item-யும் function-க்கு அனுப்பும்
//     console.log(datas);  //full object print panum
//     console.log(datas.UName); //uname mathum print panum
//     return datas; //new array result varum
// });
// console.log(result);
// console.log(result[1]); //second object print

//E.g:5
// console.log("Eg:5");
// import{Name, Address, Mail}from "./Info.js";
// console.log(Name);
// console.log(Address);
// console.log(Mail);

// //E.g:6
// console.log("Eg:6");
// import Counter from "./Info.js";
// Counter(10);

//Eg:7
console.log("Eg:7");
import userInfo,{Mobile,Laptop} from "./Info.js";
let TotalPrice=Mobile+Laptop;
console.log("Total Price:", TotalPrice);