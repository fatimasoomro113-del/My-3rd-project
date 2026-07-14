const count=document.getElementById("count");
const increase=document.getElementById("increase");
const decrease=document.getElementById("decrease");
const reset=document.getElementById("reset");
const themeBtn=document.getElementById("themeBtn");
const message=document.getElementById("message");
const changeText=document.getElementById("changeText");

let number=0;

increase.addEventListener("click",function(){
number++;
count.textContent=number;
});

decrease.addEventListener("click",function(){
number--;
count.textContent=number;
});

reset.addEventListener("click",function(){
number=0;
count.textContent=number;
});

themeBtn.addEventListener("click",function(){
document.body.classList.toggle("dark");
});

changeText.addEventListener("click",function(){

message.textContent="JavaScript DOM Manipulation Successful!";

});