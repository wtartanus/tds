function App() {
  return (
    <div className='h-screen flex justify-center items-center'>
      <div className="h-1/3 w-1/3 p-5 bg-blue-100 rounded-lg shadow-lg">
        <input className="border p-2 rounded" type="text" placeholder="enter number" defaultValue={100}></input>
        <div>
          <label htmlFor="currency-1">Test</label>
          <select className="border p-2 rounded" name="currency-1">
            <option>1</option>
          </select>
        </div>
        <div>
          <label htmlFor="currency-2">Test 2</label>
          <select className="border p-2 rounded" name="currency-2">
            <option>2</option>
          </select>
        </div>
        <p>Converted amout placeholder</p>
      </div>
    </div>
  )
}

export default App
