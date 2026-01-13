import {useCallback, useEffect, useRef, useState} from 'react';
import './App.css'

function App() {
    const [users,setUsers] = useState([])
    const [user,setUser] = useState("")
    const nameRef = useRef(null)
    const passwordRef = useRef(null)

    useEffect(() => {
        fetch("http://localhost:3000/users")
            .then(res => res.json())
            .then(setUsers)

        fetch("http://localhost:3000/me",
            {credentials:"include"})
            .then(res => res.json())
            .then(x => {
                if(x.user){
                    setUser(x.user)
                }else {
                    setUser("???")
                }
            })
    },[])

    const register = useCallback(() =>{
        fetch("http://localhost:3000/register", {
            method: "POST",
            body: JSON.stringify({
                name: nameRef.current.value,
                password: passwordRef.current.value,
            }),
            headers: {
                "Content-Type": "application/json"
            }
        }).then(() => {
            nameRef.current.value = ''
            passwordRef.current.value = ''
        })
    },[])

    const login = useCallback(() =>{
        fetch("http://localhost:3000/login", {
            method: "POST",
            body: JSON.stringify({
                name: nameRef.current.value,
                password: passwordRef.current.value,
            }),
            headers: {
                "Content-Type": "application/json"
            },
            credentials:"include"
        }).then(() => {
            nameRef.current.value = ''
            passwordRef.current.value = ''
        })
    },[])

    const lorem = useCallback(() =>{
        fetch("http://localhost:3000/lorem").then()
    },[])

  return (
    <>
        <button onClick={lorem}>get lorem</button>
        <h1>Current user: {user}</h1>
        <h1>Register / Login</h1>
        <label>
            Name
            <input type={"text"} ref={nameRef} />
        </label>
        <label>
            Password
            <input type={"password"} ref={passwordRef} />
        </label>
        <button onClick={register}>Reg</button>
        <button onClick={login}>Login</button>
        <h1>Users</h1>
        <ul>
            {users.map(x =><li key={x.id}> {x.name}</li>)}
        </ul>
    </>
  )
}

export default App
