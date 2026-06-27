const button = document.getElementById("btn");

button.addEventListener("click", async () => {

    const message = document.getElementById("message").value;

    console.log(message);

    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const text = await response.text();

    document.getElementById("output").innerText = text;
});