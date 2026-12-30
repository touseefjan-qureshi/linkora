
type MessageBubbleProps = {
  message: {
    id: number;
    text: string;
    time: string;
    sender: string;
  };
};

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isMe = message.sender === "me";

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
          isMe
            ? "bg-[#334E70] text-white rounded-br-sm"
            : "bg-slate-100 text-[#253247] rounded-bl-sm"
        }`}
      >
        <p className="text-sm">{message.text}</p>

        <p
          className={`mt-2 text-[10px] text-right ${
            isMe ? "text-slate-300" : "text-slate-400"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
