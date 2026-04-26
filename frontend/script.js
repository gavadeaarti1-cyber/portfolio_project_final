document.getElementById("contactForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const data = {
        name: document.querySelector("input").value,
        email: document.querySelectorAll("input")[1].value,
        message: document.querySelector("textarea").value
    };

    const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    alert("Message Sent!");
});