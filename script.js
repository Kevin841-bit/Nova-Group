document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;

    if(name && email && message){
        document.getElementById('status').textContent = "✅ Thank you! Your message has been sent.";
        document.getElementById('status').style.color = "#2ecc71";
        this.reset();
    } else {
        document.getElementById('status').textContent = ⚠️ Please fill all fields.";
        document.getElementById('status').style.color = "#e74c3c";
    }
});
