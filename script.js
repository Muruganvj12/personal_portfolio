// 1. EmailJS Public Key

emailjs.init({
    publicKey: "rf6ANUMR_YaNDouHe"
});


// 2. Menu Open and Close

function menu() {

    let nav = document.getElementById("navbar");

    if (nav.style.display == "block") {
        nav.style.display = "none";
    }
    else {
        nav.style.display = "block";
    }

}


// 3. Change Text

function changeText() {

    document.getElementById("typing").innerHTML =
    "Frontend Developer";

}


// 4. Contact Form - Send Email

function sendMessage() {

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {

        alert("Please fill all details");

    }

    else {
        emailjs.send("service_hq2gm1m", "template_li8nhwm", {
    name: name,
    email: email,
    message: message
})
.then(function(response) {

    console.log("SUCCESS:", response);
    alert("Email sent successfully!");

})
.catch(function(error) {

    console.log("FAILED:", error);
    alert(error.text);

});

        
    }

}