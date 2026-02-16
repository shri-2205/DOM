setTimeout(()=>{
    let elements=document.querySelectorAll(".myClass");
    elements[0].style.color="red";
    elements[1].style.color="green";
},3000);

var Samsung=document.querySelectorAll("#samsung");
Samsung.forEach((data)=>{
    console.log(data.innerText);
});

var iPhone=document.querySelectorAll("#iPhone");
iPhone.forEach((data)=>{
    console.log(data.innerText);
});

var buttons=document.querySelectorAll("button");
buttons.forEach((buttons)=>{
    buttons.addEventListener("click",()=>{
        alert(buttons.value+" clicked");
    });
});


// Step 1: querySelectorAll("#samsung")
// → இரண்டு <h1 id="samsung"> எடுத்துக்கிறது

// Step 2: foreach start ஆகுது

// 1st round:
// data = முதல்ல வரும் <h1>
// (Samsung Galaxy S23)

// 2nd round:
// data = next <h1>
// (PoCo)

// Every round:
// console.log(data.innerText) → அந்த item-ஓட text print