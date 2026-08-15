'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchMeetings } from '../lib/fetchMeetings'

export default function MeetingsClient () {
  const { data, refetch } = useQuery({
    queryKey: ['meetings'],
    queryFn: fetchMeetings
  })

  return (
    <div>
      <h2 className='text-xl font-bold mb-2'>Ваши встречи</h2>
      <ul className='space-y-2'>
        {data?.map((m: any) => (
          <li key={m.id} className='border p-2 rounded'>
            <p>{m.title}</p>
            <p className='text-sm text-gray-500'>
              {m.date} — {m.status}
            </p>
          </li>
        ))}
      </ul>
      <button
        onClick={() => refetch()}
        className='mt-4 px-3 py-1 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 transition-colors'
      >
        Обновить
      </button>
    </div>
  )
}
