document.getElementById("regform").addEventListener("submit", function(event) {
event.preventDefault();



let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let pass = document.getElementById("pass").value;

let error = "";

if (name === ""){
    error = "Name is Required";
}

else if (!email.includes("@")){
    error = "Enter a valid email";
}

else if (pass.length < 6){
    error = "Password must be atleast 6 characters long";
}


if(error){
    document.getElementById("err").textContent = error;
    return;
}

else{
    document.getElementById("err").textContent ="";
}

alert("Form submitted successfully")

})