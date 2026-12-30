import { useState } from 'react';

export default function App() {

    const [count, setCount] = useState(10);

    function increase() {
        setCount(c => c + 1);
    }

    function decrease() {
        setCount(c => c - 1);
    }

    function reset() {
        setCount(20);
    }

    // function sdd(){
    //     setCount(20)
    // }

    return (
        <div>

            <h1>Counter: {count}</h1>
            {/* <button onClick={sdd}>
                Plus
            </button> */}
            <button onClick={increase}>
                Plus
            </button>

            <button onClick={decrease}>
                Minus
            </button>

            <button onClick={reset}>
                Reset
            </button>

        </div>
    );

}