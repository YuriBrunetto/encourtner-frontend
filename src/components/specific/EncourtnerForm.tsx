import { useRef, useState } from 'react'
import { FiCopy } from 'react-icons/fi'
import { Tooltip } from 'react-tooltip'
import Input from '../ui/Input'
import type { EncourtnerUrlResponse } from '../../types/encourtner-url-response'
import toast from 'react-hot-toast'
import { isValidUrl } from '../../utils/url'

const EncourtnerForm = () => {
  const [originalUrl, setOriginalUrl] = useState('')
  const [encourtnerResponse, setEncourtnerResponse] =
    useState<EncourtnerUrlResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isValidUrl(originalUrl)) {
      setEncourtnerResponse(null)
      return toast.error('You must provide a valid URL.')
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: originalUrl })
      })
      const data = (await res.json()) as EncourtnerUrlResponse
      setEncourtnerResponse(data)
    } catch (err) {
      toast.error('Internal server error. Please, try again later.')
      console.error('Error when trying to shorten the URL:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyToClipboard = async () => {
    if (inputRef.current) {
      try {
        await navigator.clipboard.writeText(inputRef.current.value)
        toast.success('URL copied to clipboard!')
      } catch (err) {
        console.error('Failed to copy to clipboard:', err)
        toast.error('Failed to copy URL to clipboard. :(')
      }
    }
  }

  return (
    <div className="mt-4 w-full flex flex-col items-center">
      <div className="max-w-md w-full">
        <form className="flex items-center " onSubmit={handleSubmit}>
          <Input
            onChange={e => setOriginalUrl(e.target.value)}
            value={originalUrl}
            placeholder="Paste a URL to shorten it"
          />
          <button
            type="submit"
            className="bg-blue-500 cursor-pointer shadow-md ml-1 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50"
            disabled={isLoading}
          >
            {!isLoading ? 'Go' : '...'}
          </button>
        </form>

        {!!encourtnerResponse?.shortCode && (
          <div className="mt-3 relative">
            <Input
              value={`http://localhost:8080/${encourtnerResponse.shortCode}`}
              readOnly={true}
              inputRef={inputRef}
            />
            <button
              type="button"
              className="anchor-element w-8 h-8 rounded-md bg-zinc-100 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              onClick={handleCopyToClipboard}
            >
              <FiCopy className="text-zinc-500" />
            </button>

            <Tooltip
              anchorSelect=".anchor-element"
              content="Copy URL to clipboard"
              place="bottom"
              style={{ fontSize: 12 }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default EncourtnerForm
