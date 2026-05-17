function validateData() {
  var user = document.getElementById("user").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var confirm_password = document.getElementById("confirm_password").value;
  var result = document.getElementById("result");

  result.setAttribute("class" , "alert alert-danger text-center")

  if(user=="" && email=="" && password=="" && confirm_password=="") {
    result.innerHTML = "Enter your Data!";
    return false;
  }else if(user.length < 3 || user.length> 15){
    result.innerHTML = "User name must be between 3 and 15 characters!";
    return false;
  }else if(email.indexOf("@", 1)== -1 || email.indexOf(".com")== -1){
    result.innerHTML = "Please enter a valid email!";
    return false;
  }else if(password==""){
      result.innerHTML = "Password cannot be empty!";
      return false;
  }else if(password.length < 8){
    result.innerHTML = "Password must be at least 8 characters long!";
    return false;
  }else if(password != confirm_password){
    result.innerHTML = "Passwords do not match!";
    return false;
  }

  return true;
}