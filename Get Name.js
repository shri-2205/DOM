// getElementsByName → same name irukura elements ellathayum oru group-aa eduthu, one by one check panna use panna method.

function myGender(){
    var gender=document.getElementsByName("gender")
    count=0;
    gender.forEach((gen)=>{  //one by one check pannunga.
        if(gen.checked){
            alert(gen.value);
            count=1;
        }
    });
    if(count==0){
        alert("Please select any one option..");
    }
}

function myMobile(){
    var mobile=document.getElementsByName("mobile")
    count=0;
    mobile.forEach((mobile)=>{
        if(mobile.checked){
            alert(mobile.value);
            count=1;
        }
    });
    if(count==0){
        alert("Please select any one option..");
    }
}

//Browser la 3 buttons irukku (Male, Female, Other)
//✔️ Submit press panna JS start aagum
//✔️ Each button ahh check pannum
//✔️ Click pannirundha → value show pannum
//✔️ Yaarum click panna mateengana → “Please select one option”