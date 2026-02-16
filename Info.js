//✔ Export = Data send panradhu
//Import = Data receive panradhu

//Named Export
//Eg:1  direct export
// export let MyName="Shri";
// export let MyAddress="Ooty";
// export let MyMail="shri@gmail.com";

// //Eg:2  group export
// let Myname="Priya";
// let Myaddress="Salem";
// let Mymail="priya@gmail.com";
// export{Myname,Myaddress,Mymail};

// Export: It's cannot used multiple default values..
//Eg:3 Array types

// let users=["Sheji","Sharu","Gayu","Varshu","SI"];
// export default users;

// //Eg: Array of Objects
// let UserInfo=[
//     {UName:"Sheji", Address:"Trichy"},
//     {UName:"Yoga", Address:"Chennai"},
//     {UName:"Re", Address:"Karur"},
//     {UName:"Tharani", Address:"Kovai"},
// ];
// export default UserInfo;

//calling variables;
//Eg:5
// let myName="Ram";
// let myAddress="Trichy";
// let myMail="ram@gmail.com";
// export{myName as Name, myAddress as Address, myMail as Mail};

//Function type:
// //Eg:6
// function Counter(limit){
//     for(let i=1;i<=limit;i++){
//         setTimeout(()=>{
//             console.log(i);
//         },i*1000);
//     }
// }
// export default Counter;  //oru value/function/array dha export panna mudiyum


//Eg:7
let Mobile=10000;
let Laptop=65000;
let user=["Ram","Dennis","Rangan"];
export{user as default, Mobile, Laptop};

//Concept	                            Meaning
//default export user	        Import side la any name use pannalam (userInfo)
//named export Mobile, Laptop	Import side la same name use pannanum
//Calculation	                Mobile + Laptop = 75000