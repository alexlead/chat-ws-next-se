import { Message } from './ChatContainer'

export default function MessageItem ({
  message,
  isOwn
}: {
  message: Message
  isOwn: boolean
}) {
  return (
    <div className={`mb-1 flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`px-2 py-1 rounded max-w-xs break-words ${
          isOwn ? 'bg-green-900 text-right' : 'bg-gray-900 text-left'
        }`}
      >
        <div className='text-xs text-gray-200'>ID: {message.userId}</div>
        <div className = 'text-gray-200'>{message.text}</div>
        {message.status !== 'sent' && (
          <span className='ml-2 text-xs text-red-500'>⏳</span>
        )}
      </div>
    </div>
  )
}
