

let data = [
    {
        Id: 101,
        username: "leo",
        pass: "leo@123"
    },
]

function valid() {
    event.preventDefault()
    let user = document.querySelector("#user").value;
    let pass = document.querySelector("#pass").value;
    // console.log(user);
    // console.log(pass);
    for (let element of data) {
        if (user === element.username && pass === element.pass) {
            console.log("okkk");
            let msg = document.querySelector("#msg");
            console.log(msg);
            
            msg.innerHTML = "Success"
            return;
        }
    }
    let msg = document.querySelector("#msg");
    msg.innerHTML = "WRONG"
    console.log("wrong");
}
