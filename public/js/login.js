document.getElementById("loginForm").addEventListener("submit",async function(e){

e.preventDefault();

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

try{

const response=await fetch("http://localhost:3000/api/users/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,

password

})

});

const data=await response.json();

if(response.ok){

localStorage.setItem("token",data.token);

localStorage.setItem("user",JSON.stringify(data.user));

Swal.fire({

icon:"success",

title:"Login Successful",

text:"Welcome "+data.user.name

}).then(()=>{

window.location.href="index.html";

});

}else{

Swal.fire({

icon:"error",

title:"Login Failed",

text:data.message

});

}

}catch(err){

Swal.fire({

icon:"error",

title:"Server Error",

text:"Unable to connect to server"

});

}

});