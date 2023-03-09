const form = {
    user: document.getElementById("yourUsername"),
    password: document.getElementById("yourPassword"),
    submit: document.getElementById("btn"),
    };
    let button = form.submit.addEventListener("click", (e) => {
    e.preventDefault();
    const login = "http://localhost:2005/dashboard/users/login";
    
    fetch(login, {
        method: "POST",
        mode:'cors',
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
        username: form.user.value,
        password: form.password.value,
        }),
    })
        .then((response) => response.json())
        .then((data) => {   
        console.log(data);
        if (data.error) {
            alert("Error Password or Username"); /*displays error message*/
        } else {
            window.open(
            "index.html","_self"
            ); /*opens the target page while Id & password matches*/
        }
        })
        .catch((err) => {
        console.log(err);
        });
    });