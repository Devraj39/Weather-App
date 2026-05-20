import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Login(){

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const navigate=useNavigate();

async function handleLogin(){

try{

const response=await fetch(
"http://localhost:5000/auth/login",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

}

);

const data=
await response.json();

localStorage.setItem(
"token",
data.token
);

localStorage.setItem(
"username",
data.username
);

navigate("/dashboard");

}
catch(err){

console.log(err);

}

}

return(

<div className="card">

<h1>Login</h1>

<input
type="email"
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
onClick={handleLogin}
>
Login
</button>

</div>

)

}

export default Login;