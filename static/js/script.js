function sendmail(){
    let parms={
        name:document.getElementById("name").value,
        email:document.getElementById("email").value,
        sujet:document.getElementById("sujet").value,
        message:document.getElementById("message").value,
    }
    emailjs.send("service_3x5898m","template_26zvg3s",parms).then(alert("message sent"))
}