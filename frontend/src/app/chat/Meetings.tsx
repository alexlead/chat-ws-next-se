import { getQueryClient } from '../lib/getQueryClient'
import { fetchMeetings } from '../lib/fetchMeetings'
import { HydrationBoundary, dehydrate } from '@tanstack/react-query'
import MeetingsClient from './MeetingsClient'

export default async function Meetings () {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['meetings'],
    queryFn: fetchMeetings
  })

  const dehydratedState = dehydrate(queryClient)

  return (
    <HydrationBoundary state={dehydratedState}>
      <MeetingsClient />
    </HydrationBoundary>
  )
}
