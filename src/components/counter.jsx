import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="py-[100px] px-[100px]">
      <p>{count}</p>

      <div className="space-x-5">
        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-800 text-white px-6 cursor-pointer rounded-md"
        >
          minus
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-[#6bb6b6] text-white cursor-pointer px-6 rounded-md"
        >
          Plus
        </button>

        <button
          onClick={() => setTheme("dark")}
          className="bg-[#000303] text-white cursor-pointer px-6 rounded-md"
        >
          Dark
        </button>

        <button
          onClick={() => setTheme("light")}
          className="bg-[#f00c0c] text-white cursor-pointer px-6 rounded-md"
        >
          Light
        </button>

        {/* you dont  update state directly */}

        <button
          onClick={() => setCount(0)}
          className="bg-black text-white cursor-pointer px-6 rounded-md"
        >
          Reset
        </button>

        <button
          onClick={() => setIsOn(!isOn)}
          className="bg-blue-700 text-white cursor-pointer px-6 rounded-md"
        >
          {isOn ? "off" : "on"}
        </button>

        <div
          className={`${theme === "light" ? "bg-red-700" : "bg-black"} h-[100px] w-[100px] border-black border`}
        ></div>
      </div>
    </div>
  );
}

// count is a state ans useState is used to achieve it(state setter).

// state is data that changes overtime in a component, it controls how your ui behaves

// useState is a react  hook that lets you add state to a component
// the syntax is

// function state () {
//  const  [state, setState] = useState(0)
// }

// state current value
// setstate =
// /initial  value = statrting value

// rule
// you dont  update state directly

// types of state

// primity state        1
// function state () {
//  const  [state, setState] = useState(0)
// }

// string state  .............2
// contains string in the initial state
// function state () {
//  const  [theme, setState] = useState("light")
// }const [state, setState]  = useState(false)

// boolean ..........3
// contains boolean in the initial state


// array state..........4
// const [items, setItems] = useSate([])
// has an array in the initial state

// object state............5
// has an object as an initial value
// const [user, setUser] = useState({name: "john", age: 13})


// rules of useState

// only call usestate at the top level   1
// only call inside react functions............2
// do not use hook inside loop or condition     3



// Assignment
// what is state in react
// what does usestate involve
// why shouldnt we modify state directly
// how do youb update an object in a state
// link
// video


// Components

// this is a function that return ui
// react apps are built by breaking ui into small reuseable pieces
// header >>>  menu >> item >>> footer

// main div
// header
// menu
// footer

//  Props allow you to pass data into components nad its usually from parent to child
// props are input into a component
// props make component reuseable
// props are read only

// render
// in react we render multiple components using .map