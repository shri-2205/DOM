//innerHTML:

//E.g: 1 [New value set panna Old value ah remove aagum=> Replace process]
// let body=document.body;
// //body.append("DOM MANIPULATION");
// body.innerHTML+="<h1>DOM MANIPULATIONS</h1>";

//createElement, append:

//E.g: 2
// let body=document.body;
// divElement=document.createElement("div");//js oru new <div>create panum
// divElement.innerHTML="<h1>Document Object Model</h1>";//andha div kulla h1 add panum.
// //divElement.textContent="<h1>JS Document Object Model</h1>";
// body.append(divElement);

//innerText / textContent / innerHTML:

//E.g: 3 [It's using html code in Welcome & Javascript..]
let divElement=document.querySelector("div");
//console.log(divElement.innerText); //tag remove panum
//console.log(divElement.textContent);
//console.log(divElement.innerHTML); //tag oda varum
//document.write(divElement.innerHTML);//tag oda varadhu

//create h1 tag & append:

//E.g: 4 [ It's used to the create the elements in DOM...]
let body=document.body;
let divElement1=document.createElement("div");
let h1Element=document.createElement("h1");
h1Element.innerText="Welcome to Javascript";
divElement1.append(h1Element);
body.append(divElement1);

//remove, append, attributes:

//E.g: 5 [It's using html code in FName & LName...]
// let divElement=document.querySelector("div");
// let FName=document.querySelector("#FName");
// let LName=document.querySelector("#LName");

//  console.log(FName);
//  console.log(LName);

//FName.remove(); //It's removed the FName..
//LName.remove(); //It's removed the LName..
//console.log(FName.parentElement);
//console.log(document.contains(FName)); //It's used to check the element is present or not in the document..
 //divElement.append(FName); //It's added the FName..
 //divElement.append(LName); //It's added the LName..

// console.log(FName.getAttribute("id"));
// console.log(LName.getAttribute("value"));

// FName.setAttribute("id","FirstName"); // setAtribute: It's used to replace the value of id..
// LName.setAttribute("id","LastName");

// LName.removeAttribute("value"); // removeAttribute: It's used to remove the value of attribute..


//classList manipulation: ithuku o/p elements la varum

//E.g: 6 [// It's used to the html span tag code.]
//document.body.innerHTML+='<div id="MyName"></div>';
//let MyName=document.querySelector("#MyName");
//MyName.classList.add("MyClass");
//MyName.classList.remove("MyClass");
//MyName.classList.toggle("MyClass",true);
//MyName.classList.toggle("Class-1",false);

//style manipulation:

//E.g: 7
//let Name=document.querySelector("#Name");
//Name.style.color="yellow";
//Name.style.backgroundColor="black";
