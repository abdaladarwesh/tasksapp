import { useCallback, useEffect, useState, type ChangeEvent, type KeyboardEvent } from "react"
import "./index.css"
import Result from "./Components/Result";
import { Eval , AddTask} from '../wailsjs/go/main/App'

function App() {

  const [input, Setinput] = useState<string>("");
  const [result , setResult] = useState<string>("");

  const handleEnterKey = useCallback((e : KeyboardEvent) => {
    e.preventDefault()
    console.log("im here E")
    if (e.key === 'Enter'){
      console.log("im here")
      console.log(input)
      AddTask(input)
      .then((e: boolean) => {
        if (e == true){
          setResult("Task is added succesfully 👍")
        }
        else {
          setResult("Erorr occurd during adding the task 😢")
        }
        
      })
      .catch((e: any) => console.log(e))
    }
  }, [])

  useEffect(() => {
    setResult(input)
    if (input.includes("=")){
      Eval(input)
      .then ((r) => {
        const result = r as {value:string, status:boolean};
        console.log(result.status);
        result.status 
        ?
        setResult(result.value) :
        setResult("Invalid Expression")
      })
    }
    else{
      console.log("im here D")
    }
  }, [input])
  return (
    <div className=' bg-gray-600/70 backdrop-blur-lg h-screen flex flex-col justify-center items-center'>
      <input 
      type="text" 
      className='w-screen h-[40%]
      p-2 text-white 
      focus:border-none 
      focus:outline-none
      text-center'
      onKeyDownCapture={handleEnterKey}
      value={input}
      onChange={(e:ChangeEvent<HTMLInputElement>) => Setinput(e.currentTarget.value)}
      />
      {input === "" ?
      <Result input={"Type = to start using the calculator 🖩"} isOn = {true}/> : <Result input={result} isOn = {true}/>
      }
    </div>

  )
}

export default App
