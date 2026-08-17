document.getElementById("checkoutForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const pincode = document.getElementById("pincode").value;
    const payment = document.getElementById("payment").value;

    try{

        const response = await fetch("http://localhost:3000/api/orders/checkout",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                name,
                email,
                phone,
                address,
                city,
                pincode,
                payment
            })

        });

        const data = await response.json();

        if(response.ok){

            alert(data.message);

            window.location.href="index.html";

        }else{

            alert(data.message);

        }

    }catch(error){

        console.log(error);

        alert("Server Error");

    }

});