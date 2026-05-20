import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Register(){

const[username,setUsername]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const navigate=useNavigate();

async function handleRegister(){

const response=
await fetch(
"http://localhost:5000/auth/register",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username,
email,
password

})

}

);

navigate("/");

}

return(

<div className="card">

<h1>Register</h1>

<input
placeholder="Username"
value={username}
onChange={(e)=>
setUsername(e.target.value)
}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>
setEmail(e.target.value)
}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>
setPassword(e.target.value)
}
/>

<button
onClick={handleRegister}
>

Register

</button>

</div>

)

}

export default Register;