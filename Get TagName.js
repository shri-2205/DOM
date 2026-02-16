function changeClass(){
    var element=document.getElementsByTagName("h1");
    for(i=0;i<element.length;i++){
        element[i].className="MyClass";
    }
}

function hideImage(){
    var elements=document.getElementsByTagName("img");
    for(i=0;i<elements.length;i++){
        elements[i].style.display="none";
    }
}

function changeImage(){
    var elements=document.getElementsByTagName("img");
    for(i=0;i<elements.length;i++){
        elements[i].src="https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/jar-and-glow-sticks-55-random-clicks-photography-by-jodie-mcguire.jpg";
    }
}

// Method	                    Meaning	                   Example
// getElementById()	           One element	               id="box"
// getElementsByClassName()    Same class ellam	           class="item"
// getElementsByName()	       Form name same iruntha	   name="gender"
// getElementsByTagName()	   Same tag ellam	           <p>, <h1>, <input></input>