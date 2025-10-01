function App() {
  return (
    <div className='h-screen flex justify-center items-center'>
      <div className="h-1/3 w-1/3 p-5 bg-blue-100 rounded-lg shadow-lg flex flex-col justify-center items-center">
        <div className="flex justify-between pb-5 w-full items-center">
          <input 
            className="border p-2 rounded mr-3 bg-white w-3/4" 
            type="text" 
            defaultValue={100}
          />
          <select className="border p-2 rounded bg-white w-1/4" name="currency-1">
            <option selected>PLN</option>
            <option>USD</option>
             <option>EUR</option>
          </select>
        </div>
        <div className="flex justify-between w-full items-center">
          <p className="mr-3 w-3/4">Converted amout placeholder</p>
          <select className="border p-2 rounded bg-white w-1/4" name="currency-2">
            <option>PLN</option>
            <option selected>USD</option>
            <option>EUR</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default App
