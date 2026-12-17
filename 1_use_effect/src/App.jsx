import {useState, useEffect} from "react"

const App = () => {

  const [data, setData] = useState([])

  useEffect(() => {

    async function getData() {

      const response = await fetch("https://jsonplaceholder.typicode.com/todos")

      const data= await response.json()

      if (data && data. length) setData(data)
    }
  getData()
  }, [])

  return <div>

      <ul>

        {data.map((todo) => (

          <section key={todo.id}>
            <li>{todo.title}</li>
            <li>{todo.body}</li>
          </section>

        ))}

      </ul>

  </div>;

}
export default App