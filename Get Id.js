//getelementid:
// Text change panna
function changeText(){
    let textElement=document.getElementById("myText");
    textElement.innerHTML="SsVGsS";
}

// Div color change
var myDiv=document.getElementById("myDiv");
myDiv.style.backgroundColor="lightblue";

// Button click alert
var myButton=document.getElementById("myButton");
myButton.addEventListener("click",function(){
    alert("Button clicked");
});

// Input value alert
var submitBtn=document.getElementById("myBtn");
submitBtn.addEventListener("click",function(){
    var data=document.getElementById("myInput");
    alert(data.value); //“User box la type panninathu enna nu pakka alert use pannuvom.”
});

// Checkbox checked or not
function myFunction(){
    var myCheckBox=document.getElementById("myCheckBox");
    if(myCheckBox.checked){
        alert("Checkbox is Checked");
    }else{
        alert("Checkbox isn't checked");
    }
}

// Image change
function changeImage(){
    var myImag=document.getElementById("myImag");
    myImag.src="https://th.bing.com/th/id/OIP.rvSWtRd_oPRTwDoTCmkP5gHaE8?w=4608&h=3072&rs=1&pid=ImgDetMain";
}
