import { useState } from 'react'
import Input from '../ui/Input'
import { FaCopy } from 'react-icons/fa'
import { FiCopy } from 'react-icons/fi'
import { Tooltip } from 'react-tooltip'

const EncourtnerForm = () => {
  const [originalUrl, setOriginalUrl] = useState('')
  const [shortenedUrl, setShortenedUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)
  }

  return (
    <div className="mt-4 w-full flex flex-col items-center">
      <div className="max-w-md w-full">
        <form className="flex items-center " onSubmit={handleSubmit}>
          <Input
            onChange={e => setOriginalUrl(e.target.value)}
            value={originalUrl}
            placeholder="Paste a link to shorten it"
          />
          <button
            type="submit"
            className="bg-blue-500 cursor-pointer shadow-md ml-1 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50"
            disabled={isLoading}
          >
            Shorten
          </button>
        </form>

        <div className="mt-3 relative">
          <Input value="https://encourtner.com/abc123" readOnly={true} />
          <button
            type="button"
            className="anchor-element w-8 h-8 rounded-md bg-zinc-100 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <FiCopy className="text-zinc-500" />
          </button>

          <Tooltip
            anchorSelect=".anchor-element"
            content="Copy to clipboard"
            place="bottom"
            style={{ fontSize: 12 }}
          />
        </div>
      </div>
    </div>
  )
}

export default EncourtnerForm
