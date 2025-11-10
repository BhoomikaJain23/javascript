const input= document.getElementById("text");
const list= document.getElementById("list-items");

list.innerHTML=localStorage.getItem("tasks");

function addText(){
    if(input.value.trim()===''){
        alert("write compulsory!");
    }
    else{
    let li = document.createElement("li");
    li.innerHTML=input.value;
    list.appendChild(li);
    let span  =document.createElement("span");
    span.innerHTML="\u00d7";
    li.appendChild(span);
    }
  input.value='';
}
list.addEventListener("click",function(e){
  if(e.target.tagName=="LI"){
    e.target.classList.toggle("checked");
    saveData();
  }
  else if(e.target.tagName==="SPAN"){
   e.target.parentElement.remove();
    saveData();
  }
},false);

function saveData(){
  localStorage.setItem("tasks",list.innerHTML);
}

