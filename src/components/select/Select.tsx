import { type Option } from "../../types";

type SelectProps = {
  options: Option[],
  onChange: (value: string) => void,
  htmlClass?: string
}

export default function Select({
  options,
  onChange,
  htmlClass = '' 
}: SelectProps) {
  return (
    <select
      className={`border p-2 rounded bg-white ${htmlClass}`}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map(({ value, isSelected }) => <option
        value={value}
        selected={isSelected}
      >{value}</option>)}
    </select>
  )
}
