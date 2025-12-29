let admins = JSON.parse(localStorage.getItem("admins"))||[{user:"yoeynewman",pass:"ynewman770",role:"main"}];
localStorage.setItem("admins",JSON.stringify(admins));
function login(){
let a=admins.find(x=>x.user===user.value&&x.pass===pass.value);
if(!a) return alert("Invalid");
localStorage.setItem("currentAdmin",JSON.stringify(a));
location.href="admin-dashboard.html";
}