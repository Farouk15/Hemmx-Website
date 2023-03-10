const form = {
    user: document.querySelector("#nname"),
    email: document.querySelector("#email"),
    password: document.querySelector("#npass"),
    submit: document.querySelector("#nbtn"),
    };
    let button = form.submit.addEventListener("click", (e) => {
    e.preventDefault();
    const reg = "http://localhost:2005/dashboard/users/";
    
    fetch(reg, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
        username: form.user.value,    
        email: form.email.value,
        password: form.password.value,
        }),
    })
        .then((response) => response.json())
        .then((data) => {
        console.log(data);
        // code here //
        if (data.error) {
            alert("error"); /*displays error message*/
        } else {
            window.open(
            "index.html"
            ); /*opens the target page while Id & password matches*/
        }
        })
        .catch((err) => {
        console.log(err);
        });
    });