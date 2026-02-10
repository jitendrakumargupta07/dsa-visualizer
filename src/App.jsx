import { useState } from "react"
import { bubbleSort, linearSearch } from "./algorithms"

export default function App() {
  const [arr, setArr] = useState(generateArray())
  const [active, setActive] = useState(null)
  const [search, setSearch] = useState("")

  return (
    <div className="app">
      <h1>DSA Visualizer</h1>

      <div className="controls">
        <button onClick={() => setArr(generateArray())}>Generate</button>
        <button onClick={() => bubbleSort(arr, setArr)}>Bubble Sort</button>
        <input
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={() => linearSearch(arr, Number(search), setActive)}>
          Linear Search
        </button>
      </div>

      <div className="bars">
        {arr.map((v, i) => (
          <div
            key={i}
            className={`bar ${i === active ? "active" : ""}`}
            style={{ height: `${v * 3}px` }}
          >
            {v}
          </div>
        ))}
      </div>
    </div>
  )
}

const generateArray = () =>
  Array.from({ length: 15 }, () => Math.floor(Math.random() * 50) + 5)
