// import { useEffect, useState } from 'react';

// export default function Weather() {
//   const [temp, setTemp] = useState(null);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     fetch('https://api.open-meteo.com/v1/forecast?latitude=19.07&longitude=72.88&current=temperature_2m')
//       .then(res => res.json())
//       .then(data => setTemp(data.current.temperature_2m))
//       .catch(() => setError(true));
//   }, []);

//   if (error) return <p>Could not load</p>;
//   if (temp === null) return <p>Loading...</p>;
//   return <h2>Mumbai: {temp}°C</h2>;
// }

// import { useState, useEffect } from 'react';

// export default function App() {

//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         console.log("Component rendered!");
//     });

//     return (
//         <div>
//             <h2>Count: {count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//         </div>
//     );
// }
// import { useEffect } from 'react';

// export default function App() {

//     useEffect(() => {
//         console.log("Component Loaded!");
//     }, []);

//     return (
//         <h1>Hello React</h1>
//     );
// }
// import { useState, useEffect } from 'react';

// export default function App() {

//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         console.log("Count Updated:", count);
//     }, [count]);

//     return (
//         <div>
//             <h2>Count: {count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//         </div>
//     );
// }

// import { useEffect } from 'react';

// export default function App() {

//     useEffect(() => {

//         const timer = setInterval(() => {
//             console.log("Hello React");
//         }, 5000);

//         return () => {
//             clearInterval(timer);
//         };

//     }, []);

//     return <h1>Timer Example</h1>;
// }

import { useState, useEffect } from 'react';

export default function App() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsers(data));

    }, []);

    return (
        <div>
            <h2>User List</h2>

            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}