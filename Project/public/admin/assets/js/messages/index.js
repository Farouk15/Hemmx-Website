function updateMessage(checkbox) {
    if (checkbox.checked==true) {
        Toastify({
            text: "Changes saved successfully",
            duration: 1000,
            newWindow: true,
            close: true,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
                background: "#008CFF",
            },
          }).showToast();
        fetch("http://localhost:2005/dashboard/message/update?id="+checkbox.id+"&checked=1").then((results)=>{return results.json()}).then((results)=>{
        })
    } else {
        Toastify({
            text: "Changes saved successfully",
            duration: 1000,
            newWindow: true,
            close: true,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
              background: "#008CFF",
            },
          }).showToast();
        fetch("http://localhost:2005/dashboard/message/update?id="+checkbox.id+"&checked=0").then((results)=>{return results.json()}).then((results)=>{
        })
    }
}