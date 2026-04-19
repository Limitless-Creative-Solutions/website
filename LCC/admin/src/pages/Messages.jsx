import { useState, useEffect } from 'react';
import { getMessages, deleteMessage } from '../utils/api';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const data = await getMessages();
      setMessages(data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this message?')) {
      try {
        await deleteMessage(id);
        fetchMessages();
      } catch (error) {
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Messages</h1>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg._id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{msg.name}</h3>
                <p className="text-gray-600">{msg.email}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${msg.isRead ? 'bg-gray-200' : 'bg-blue-100 text-blue-600'}`}>
                {msg.isRead ? 'Read' : 'New'}
              </span>
            </div>
            <h4 className="font-semibold mb-2">{msg.subject}</h4>
            <p className="text-gray-700 mb-4">{msg.message}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{new Date(msg.createdAt).toLocaleString()}</span>
              <button onClick={() => handleDelete(msg._id)} className="text-red-600 hover:text-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
