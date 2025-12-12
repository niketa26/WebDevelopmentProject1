// Show login popup
document.getElementById("loginBtn").onclick = ()=>{
    document.getElementById("loginPopup").style.display="flex";
}

// Close other open popup & open signup
function openSignup(){
    document.getElementById("loginPopup").style.display="none";
    document.getElementById("signupPopup").style.display="flex";
}

// Create Account
function createAccount(){
 let email = document.getElementById("signupEmail").value;
 let pass  = document.getElementById("signupPass").value;

 if(pass.length < 6){
   alert("Password must be minimum 6 characters");
   return;
 }

 localStorage.setItem("user", email);
 localStorage.setItem("pass", pass);

 alert("Signup Successful! Now Login.");
 document.getElementById("signupPopup").style.display="none";
 document.getElementById("loginPopup").style.display="flex";
}


// Login
function loginUser(){
 let email = document.getElementById("loginEmail").value;
 let pass  = document.getElementById("loginPass").value;

 if(email === localStorage.getItem("user")
 && pass === localStorage.getItem("pass")){

   alert("Login Successful");
   document.getElementById("loginPopup").style.display="none";

 }else{
   alert("Wrong Email or Password");
 }
}