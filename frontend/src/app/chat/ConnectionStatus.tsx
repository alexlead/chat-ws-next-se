export default function ConnectionStatus ({
  connected
}: {
  connected: boolean
}) {
  return (
    <p className='mt-2 text-sm'>
      Статус: {connected ? '✅ связь есть' : '❌ нет связи'}
    </p>
  )
}
