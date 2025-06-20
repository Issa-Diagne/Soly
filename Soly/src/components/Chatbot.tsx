
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

const predefinedResponses = {
  "bonjour": "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
  "hello": "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
  "salut": "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
  "livraison": "Nous proposons une livraison gratuite sur Dakar en moins de 48h. Pour les autres régions, le délai peut varier.",
  "prix": "Nos prix varient selon les produits. Vous pouvez consulter notre page Produits pour plus d'informations.",
  "paiement": "Nous acceptons les paiements via Wave et Orange Money.",
  "contact": "Vous pouvez nous contacter par email à info@solydrinks.com ou par téléphone au +221 XX XXX XX XX.",
  "produits": "Nous proposons plusieurs produits comme le jus de Bissap, le jus de Gingembre, le jus de Bouye et le jus de Tamarin. Consultez notre page Produits pour les détails.",
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Bonjour ! Je suis le chatbot de Soly Drinks. Comment puis-je vous aider aujourd'hui ?",
      isUser: false,
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(input.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isUser: false,
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };
  
  const getBotResponse = (userInput: string): string => {
    // Check for predefined responses
    for (const [keyword, response] of Object.entries(predefinedResponses)) {
      if (userInput.includes(keyword)) {
        return response;
      }
    }
    
    // Default responses
    if (userInput.includes('merci')) {
      return "De rien ! Y a-t-il autre chose que je peux faire pour vous ?";
    } else if (userInput.includes('bye') || userInput.includes('au revoir')) {
      return "Au revoir ! N'hésitez pas à revenir si vous avez d'autres questions.";
    }
    
    return "Je ne comprends pas votre demande. Pouvez-vous reformuler ou demander des informations sur nos produits, la livraison, les paiements ou nous contacter ?";
  };
  
  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-lg w-80 sm:w-96 flex flex-col overflow-hidden" style={{ height: '500px' }}>
          <div className="bg-lime-600 p-3 text-white flex justify-between items-center">
            <h3 className="font-medium">Soly Drinks Assistant</h3>
            <Button variant="ghost" size="icon" onClick={toggleChatbot} className="h-8 w-8 text-white hover:bg-lime-700 rounded-full">
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            {messages.map(message => (
              <div 
                key={message.id}
                className={`mb-3 ${message.isUser ? 'text-right' : ''}`}
              >
                <div 
                  className={`inline-block p-3 rounded-lg max-w-[80%] ${
                    message.isUser 
                      ? 'bg-lime-600 text-white rounded-br-none' 
                      : 'bg-gray-100 text-gray-800 rounded-bl-none'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="mb-3">
                <div className="inline-block p-3 rounded-lg bg-gray-100 text-gray-800 rounded-bl-none">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} className="border-t p-3 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tapez votre message..."
              className="flex-1"
            />
            <Button type="submit" size="icon" className="bg-lime-600 hover:bg-lime-700">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      ) : (
        <Button 
          onClick={toggleChatbot} 
          size="lg" 
          className="bg-lime-600 hover:bg-lime-700 rounded-full h-14 w-14 shadow-md flex items-center justify-center"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
};

export default Chatbot;
