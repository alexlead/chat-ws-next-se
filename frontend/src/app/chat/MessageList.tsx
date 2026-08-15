import { useEffect, useRef } from 'react'
import { Message } from './ChatContainer'
import MessageItem from './MessageItem'

export default function MessageList ({
  messages,
  userId
}: {
  messages: Message[]
  userId: string
}) {
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className='border h-64 overflow-y-auto p-2 mb-2'>
      {messages.map(m => (
        <MessageItem key={m.id} message={m} isOwn={m.userId === userId} />
      ))}
      <div ref={endRef} />
    </div>
  )
}
