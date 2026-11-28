function showGreeting() {

    // Get input value
    let name = document.getElementById("username").value;

    // Display greeting message
    let text = "<h3>Hello, " + name + "!</h3>";

    text += "<ul>";

    // Loop input 5 times
    for (let i = 1; i <= 5; i++) {
        text += "<li>" + name + "</li>";
    }

    text += "</ul>";

    // Display output using innerHTML
    document.getElementById("output").innerHTML = text;
}