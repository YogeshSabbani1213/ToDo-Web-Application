//Entry App
import Header from "./components/Header"
import ToDoList from "./components/ToDoList"
import './components/Style.css'

function App() {


  return (
    <div className='body'>
      <Header/>
      <ToDoList/>
    </div>
  )
}

export default App