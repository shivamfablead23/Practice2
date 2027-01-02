// import { useContext } from 'react';
// import { UserContext } from './App';

// function User() {

//     const username = useContext(UserContext);

//     return (
//         <div>
//             <h2>User Component</h2>

//             <h3>Welcome {username}</h3>
//         </div>
//     );
// }

// export default User;
import ErrorBoundary from './ErrorBoundary';
import Student from './Student';

function App() {

    return (
        <div>

            <h1>Student Management</h1>

            <ErrorBoundary>
                <Student />
            </ErrorBoundary>

        </div>
    );
}

export default App;