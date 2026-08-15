'use client'

import { useEffect, useRef, useState } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import ConnectionStatus from './ConnectionStatus'

export interface Message {
  id: number
  userId: string
  text: string
  status: 'sent' | 'pending' | 'failed'
}

export default function ChatContainer () {
  const [messages, setMessages] = useState<Message[]>([])
  const [connected, setConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const msgId = useRef(0)

  const [userId] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatUserId')
      if (saved) return saved
      const newId = crypto.randomUUID()
      localStorage.setItem('chatUserId', newId)
      return newId
    }
    return 'server'
  })

  const connect = () => {
    const ws = new WebSocket('ws://localhost:8081')
    wsRef.current = ws

    ws.onopen = () => {
      setConnected(true)

      // пересылаем все сообщения, которые не были доставлены
      setMessages(prev =>
        prev.map(m => {
          if (m.status !== 'sent') {
            ws.send(JSON.stringify({ userId: m.userId, text: m.text }))
            return { ...m, status: 'pending' }
          }
          return m
        })
      )
    }

    ws.onclose = () => setConnected(false)

    ws.onmessage = e => {
      try {
        const data = JSON.parse(e.data.toString())
        const { userId: senderId, text } = data

        setMessages(prev => {
          const found = prev.find(
            m =>
              m.text === text && m.userId === senderId && m.status === 'pending'
          )
          if (found) {
            return prev.map(m =>
              m.id === found.id ? { ...m, status: 'sent' } : m
            )
          }
          if (senderId !== userId) {
            return [
              ...prev,
              { id: ++msgId.current, userId: senderId, text, status: 'sent' }
            ]
          }
          return prev
        })
      } catch {
        console.error('Invalid message format')
      }
    }
  }

  useEffect(() => {
    connect()
    const interval = setInterval(() => {
      if (!connected) connect()
    }, 5000)
    return () => clearInterval(interval)
  }, [connected])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      setMessages(prev => [
        ...prev,
        { id: ++msgId.current, userId, text, status: 'failed' }
      ])
      return
    }
    setMessages(prev => [
      ...prev,
      { id: ++msgId.current, userId, text, status: 'pending' }
    ])
    wsRef.current.send(JSON.stringify({ userId, text }))
  }

  return (
    <div>
      <h2 className='text-xl font-bold mb-2'>Чат</h2>
      <MessageList messages={messages} userId={userId} />
      <MessageInput onSend={sendMessage} />
      <ConnectionStatus connected={connected} />
    </div>
  )
}
