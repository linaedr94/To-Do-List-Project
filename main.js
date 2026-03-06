const button= document.querySelector("button");
const input = document.querySelector("input")
const form = document.querySelector("form");
const conainer=document.getElementById("conainer");


conainer.style.border= "3px solid white";
//conainer.addEventListener("click",(eo) => {

  //if (eo.target.className == "icon-trash icon") {
  //  eo.target.parentElement.parentElement.remove()
    
//  else if ( eo.target.className == "icon-angry2 icon"){

              // eo.target.classList.add("dn");
              //  const heart = `<span class="icon-heart">   </span>`

//eo.target.parentElement.parentElement
//.querySelector(".task-text").classList.add("finish");


            //  eo.target.parentElement.innerHTML += heart;}


   //else if(eo.target.className == "icon-heart"){

//eo.target.parentElement.parentElement
//.querySelector(".task-text").classList.remove("finish");

//eo.target.classList.add("dn");

//const addAngery =`<span class="icon-angry2 icon"> </span>`
//eo.target.parentElement.innerHTML += addAngery;}




  //else if (eo.target.className =="icon-star icon"){
  //eo.target.classList.add("orange");
    //conainer.prepend(eo.target.parentElement);}
  //else if(eo.target.className == "icon-star icon orange"){
  //eo.target.classList.remove("orange");});
  
  
    
  
  







form.addEventListener("submit",(eo) => {
  eo.preventDefault();
const task =   
`<div class = "task" >
<span class="icon-star icon"> </span>
<p class="task-text"> ${input.value}</p>
<div>
<span class="icon-trash icon"> </span>
<span class="icon-angry2 icon"> </span>
</div>
  </div>`
conainer.innerHTML+= task;
input.value= "  ";


});



  conainer.addEventListener("click",(eo) => {
switch (eo.target.className ) {
  case "icon-trash icon":
      eo.target.parentElement.parentElement.remove();
    break;
  case "icon-angry2 icon":
    eo.target.classList.add("dn");
      const heart = `<span class="icon-heart">   </span>`;

      eo.target.parentElement.parentElement
        .getElementsByClassName("task-text")[0]
        .classList.add("finish");

      eo.target.parentElement.innerHTML += heart;
    break;
      case "icon-heart":
    
eo.target.parentElement.parentElement
.querySelector(".task-text").classList.remove("finish");

eo.target.classList.add("dn");

const addAngery =`<span class="icon-angry2 icon"> </span>`
eo.target.parentElement.innerHTML += addAngery;

    break;
    
      case "icon-star icon":
          eo.target.classList.add("orange");
    conainer.prepend(eo.target.parentElement)
    
    break;
      case "icon-star icon":
      eo.target.classList.add("orange");
    conainer.prepend(eo.target.parentElement);
    break;
case "icon-star icon orange":
  eo.target.classList.remove("orange");
    break;
  default:
    break;}});