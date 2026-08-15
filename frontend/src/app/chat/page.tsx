import Meetings from './Meetings';
import ChatContainer from './ChatContainer';

export default function ChatPage() {
  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      <Meetings />
      <ChatContainer />
    </div>
  );
}
