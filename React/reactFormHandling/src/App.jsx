// import React from 'react'
// import { useState } from 'react';

// const App = () => {

//   const submitHandler=(e)=>{
//     e.preventDefault()
//     console.log('Form submitted');
//   }

//   return (
//     <div>
//       <form onSubmit={(e)=>{
//         submitHandler(e)
//       }}>
//         <input type="text" placeholder='Enter your name' />
//         <button>submit</button>
//       </form>
//     </div>
//   )
// }




import { useState } from 'react';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const ready = email.includes('@') && password.length >= 8;

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            alert('Logging in ' + email);
        }}>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />

            <button disabled={!ready}>
                Log in
            </button>

        </form>
    );
}
