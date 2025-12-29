let order = {};
function step1() {
order.fname = fname.value;
order.lname = lname.value;
order.email = email.value;
order.phone = phone.value;
step2.style.display='block';
s2.style.display='block';
}
function step2() {
const reader = new FileReader();
reader.onload=()=>{
order.image = reader.result;
step3.style.display='block';
s3.style.display='block';
};
reader.readAsDataURL(image.files[0]);
}
function submit(method){
order.payment = method;
let orders = JSON.parse(localStorage.getItem("orders"))||[];
orders.push(order);
localStorage.setItem("orders",JSON.stringify(orders));
location.href='confirm.html';
}