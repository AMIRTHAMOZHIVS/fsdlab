function validateForm() {

    var name = document.getElementById("name").value;
    var voterid = document.getElementById("voterid").value;
    var age = document.getElementById("age").value;
    var aadhar= document.getElementById("aadhar").value;

    if (name == "") {
        alert("Name must be filled");
        return false;
    }

    if (age == "") {
        alert("Age must be filled");
        return false;
    }

    var birthDate = new Date(age);
    var today = new Date();
    var age1 = today.getFullYear() - birthDate.getFullYear();

    if(age1<18){
        alert("Age should be above 18 to vote");
        return false;
    }

    if (voterid == "") {
        alert("Voter ID must be filled");
        return false;
    }
    if (aadhar == "") {
        alert("Please upload Aadhaar PDF");
        return false;
    }
    if (!aadhar.endsWith(".pdf")) {
        alert("Only PDF file is allowed for Aadhaar");
        return false;
    }

    alert("Registration Successful!");
    return true;
}

