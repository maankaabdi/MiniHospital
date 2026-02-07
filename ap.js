const form=document.getElementById("form");
const list=document.getElementById("list");
const msg=document.getElementById("message");
const clearAll=document.getElementById("clearAll");
// if(name === "" || phone === "" || doctor === ""){
//    alert("Fadlan buuxi xogta");
//    return;
// }

let users=JSON.parse(localStorage.getItem("users")) || [];
let queue=users.length?users[users.length-1].number+1:1;

displayUsers();

form.addEventListener("submit",function(e){
e.preventDefault();

const name=document.getElementById("name").value;
const age=document.getElementById("age").value;
const phone=document.getElementById("phone").value;
const doctor=document.getElementById("doctor").value;
const date=document.getElementById("date").value;

if(name === "" || phone === "" || doctor === ""){
   alert("Fadlan buuxi xogta");
   return;
}
if(!name||!age||!phone||!doctor||!date){
msg.textContent="Fadlan buuxi dhammaan!";
msg.className="error";
return;
}

const user={
number:queue++,
name,age,phone,doctor,date
};

users.push(user);
save();
displayUsers();
msg.textContent="Xogtada wa la diiwaangeliyey!";
msg.className="success";
form.reset();
});

function displayUsers(){
list.innerHTML="";
users.forEach((u,i)=>{
const li=document.createElement("li");
li.innerHTML=`
<b>Lambar:</b> ${u.number}<br>
Magac: ${u.name}<br>
Da': ${u.age}<br>
Tel: ${u.phone}<br>
Dhakhtar: ${u.doctor}<br>
Taariikh: ${u.date}<br>
<button class="deleteBtn" onclick="deleteUser(${i})">Delete</button>
`;
list.appendChild(li);
});
}

function deleteUser(index){
users.splice(index,1);
save();
displayUsers();
}

clearAll.addEventListener("click",()=>{
if(confirm("Ma hubtaa inaad tirtireyso dhammaan xogta?")){
users=[];
queue=1;
save();
displayUsers();
}
});

function save(){
localStorage.setItem("users",JSON.stringify(users));
}
// if(name === "" || phone === "" || doctor === ""){
//    alert("Fadlan buuxi xogta");
//    return;
// }