import { useState } from 'react'

export default function MessageInput ({
  onSend
}: {
  onSend: (text: string) => void
}) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    onSend(input)
    setInput('')
  }

  return (
    <div className='flex gap-2'>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            e.preventDefault()
            handleSend()
          }
        }}
        className='border flex-1 px-2'
      />
      <button
        onClick={handleSend}
        className='px-3 py-1 bg-green-900 text-white rounded'
      >
        Отправить
      </button>
    </div>
  )
}
