const form = {
    user: document.getElementById("#nyourUsername"),
    email: document.getElementById("#yourEmail"),
    password: document.getElementById("#nyourPass"),
    submit: document.getElementById("#nbtn"),
    };
    let button = form.submit.addEventListener("click", (e) => {
    e.preventDefault();
    const reg = "http://localhost:2005/users/";
    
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
            "index.html","_self"
            ); /*opens the target page while Id & password matches*/
        }
        })
        .catch((err) => {
        console.log(err);
        });
    });