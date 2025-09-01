interface InputProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
  placeholder?: string
  readOnly?: boolean
}

const Input = ({
  onChange,
  value,
  placeholder,
  readOnly = false
}: InputProps) => {
  return (
    <input
      type="text"
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-white shadow-xs px-4 py-2 border border-zinc-300 ${readOnly ? 'text-blue-500' : 'text-zinc-800'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
      value={value}
      readOnly={readOnly}
    />
  )
}

export default Input
