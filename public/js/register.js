document.getElementById("registerForm").addEventListener("submit", async function(e){

e.preventDefault();

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
const confirmPassword=document.getElementById("confirmPassword").value;

if(password!==confirmPassword){

Swal.fire({
icon:"error",
title:"Password Mismatch",
text:"Both passwords must be same"
});

return;

}

try{

const response=await fetch("http://localhost:3000/api/users/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
password
})

});

const data=await response.json();

if(response.ok){

Swal.fire({

icon:"success",

title:"Registration Successful",

text:data.message

}).then(()=>{

window.location.href="login.html";

});

}else{

Swal.fire({

icon:"error",

title:"Registration Failed",

text:data.message

});

}

}catch(err){

Swal.fire({

icon:"error",

title:"Server Error",

text:"Please try again later"

});

}

});