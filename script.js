







const menuBtn =document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click",function (){
   menu.classList.toggle("show");
});

const heading =document.getElementById("demo");
const text =heading.textContent;
console.log(text)
heading.innerHTML ="";

[...text].forEach((char,i)=>{
const span =document.createElement("span");
if (char === ""){
   span.innerHTML = "&nbsp;";
   span.classList.add("space");
}else{
   span.textContent =char;
}
span.style.animationDelay =`${i*0.08}s`;
heading.appendChild(span);
});

