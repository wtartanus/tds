import Select from "./components/select/Select"

const currencies = ['PLN', 'USD', 'EUR'];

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
          <Select
            options={currencies.map(value => ({ isSelected: false, value}))}
            onChange={(val) => console.log(val)} 
            htmlClass="w-1/4"
          />
        </div>
        <div className="flex justify-between w-full items-center">
          <p className="mr-3 w-3/4">Converted amout placeholder</p>
          <Select
            options={currencies.map(value => ({ isSelected: false, value}))}
            onChange={(val) => console.log(val)} 
            htmlClass="w-1/4"
          />
        </div>
      </div>
    </div>
  )
}

export default App
