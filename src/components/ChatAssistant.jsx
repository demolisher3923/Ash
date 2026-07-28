import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Smile, Star } from 'lucide-react';
import { playClick } from '../utils/sound';

const CHARACTER_RESPONSES = {
  bubu: {
    name: "Bubu Bear",
    color: "from-pink-400 to-pink-500",
    avatar: "🐻",
    greeting: "Hello Aesha! I am Bubu! I love you so much ❤️! Do you want a big squishy bear hug? Or do you want to play?",
    typingSpeed: 1000,
    responses: [
      "You are the bestest friend ever! Dudu says so too!",
      "I built a giant heart database, and it's 100% full of Aesha!",
      "If you're ever sad, just click on me and I will give you virtual cookies 🍪.",
      "Are you ready for cake? I hope you save a slice for me!",
      "You are so smart! Did you code this website yourself? Oh wait, your friend did it for you, because you are a queen!",
      "Dudu is sleeping right now, so I can tell you a secret: you are our favorite human!",
      "Huuuuuuug! *squeezes you*"
    ]
  },
  dudu: {
    name: "Dudu Panda",
    color: "from-purple-400 to-purple-500",
    avatar: "🐼",
    greeting: "Hey Aesha. I'm Dudu. Bubu was talking about you all day so I came to check. Are we eating cake yet?",
    typingSpeed: 800,
    responses: [
      "I am 99% sarcasm and 1% sleeping. Don't wake me up unless you have chocolate.",
      "Bubu is being too clingy today. Can you hold him for a second?",
      "Happy Birthday Aesha! You survived another year of Bubu's silly hugs.",
      "My local data suggests that you are an extremely premium friend.",
      "Did you know that friendship has no compiler errors? It just runs.",
      "I'm going to take a nap. Text me when the food arrives.",
      "Whatever Bubu said, I did not eat his cupcake! (Okay, maybe I did...)"
    ]
  },
  shinchan: {
    name: "Shinchan Nohara",
    color: "from-amber-400 to-red-500",
    avatar: "👦",
    greeting: "Uhehe! Hola Aesha-sis! Nohara Shinnosuke here! Do you have any chocochips for me? 🍫",
    typingSpeed: 1200,
    responses: [
      "Look at me, doing the elephant dance! *wiggle wiggle*",
      "Misae is angry at me again, can I hide in your birthday vault?",
      "Action Mask says Aesha is a superhero! Biba! 🦸‍♀️",
      "You look so pretty today! Are you going on a date with a handsome guy?",
      "Chocochips are life. Friendship is also good, I guess.",
      "Uhehe! Shiro says happy birthday! *woof*",
      "I tried to write you a letter but I drew a drawing of a potato instead."
    ]
  }
};

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [character, setCharacter] = useState('bubu');
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const charData = CHARACTER_RESPONSES[character];

  // Initialize messages when character changes
  useEffect(() => {
    setMessages([
      {
        id: 1,
        sender: 'char',
        text: CHARACTER_RESPONSES[character].greeting,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [character]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    playClick();
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputVal,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate character typing
    setTimeout(() => {
      const charResponses = charData.responses;
      const randomReply = charResponses[Math.floor(Math.random() * charResponses.length)];
      
      const charMsg = {
        id: Date.now() + 1,
        sender: 'char',
        text: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages(prev => [...prev, charMsg]);
    }, charData.typingSpeed);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col items-end md:bottom-6 md:right-6">
      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] max-w-[320px] h-[420px] md:max-w-[350px] md:h-[480px] glass-premium border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden mb-4 animate-[scaleIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
          {/* Top Bar */}
          <div className={`p-4 bg-gradient-to-r ${charData.color} text-white flex items-center justify-between`}>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{charData.avatar}</span>
              <div>
                <p className="font-bold font-heading text-sm">{charData.name}</p>
                <p className="text-[10px] opacity-90">Online & ready to chat</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Character Selector */}
              <select
                value={character}
                onChange={(e) => {
                  playClick();
                  setCharacter(e.target.value);
                }}
                className="bg-black/20 text-xs rounded-lg px-2 py-1 border border-white/15 outline-none font-semibold cursor-pointer"
              >
                <option value="bubu">Bubu Bear</option>
                <option value="dudu">Dudu Panda</option>
                <option value="shinchan">Shinchan</option>
              </select>

              <button
                onClick={() => {
                  playClick();
                  setIsOpen(false);
                }}
                className="p-1 hover:bg-black/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/10">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs md:text-sm ${
                    m.sender === 'user'
                      ? 'bg-purple-600 text-white rounded-tr-none'
                      : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-gray-500 mt-1 px-1">{m.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="bg-white/10 text-gray-200 rounded-2xl rounded-tl-none px-3.5 py-2.5 flex gap-1 border border-white/5">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2 bg-black/20">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={`Message ${charData.name}...`}
              className="flex-1 glass-input rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              className={`p-2 bg-gradient-to-r ${charData.color} rounded-xl text-white hover:scale-105 active:scale-95 transition-all shadow-md`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => {
            playClick();
            setIsOpen(true);
          }}
          className="mr-1 md:mr-3 flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 rounded-full shadow-2xl text-white hover:scale-110 active:scale-95 transition-all relative border border-white/20 animate-bounce"
          style={{ animationDuration: '3s' }}
        >
          <MessageCircle className="w-6 h-6 fill-white/10" />
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-pink-500 items-center justify-center text-[9px] font-bold text-white">1</span>
          </span>
        </button>
      )}
    </div>
  );
}
export default ChatAssistant;
