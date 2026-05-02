import { useState, useEffect } from "react";
import { MessageSquare, Trash2, Mail, Calendar, User, X, CheckCircle } from "lucide-react";
import { Message } from "../../types";
import { motion, AnimatePresence } from "motion/react";

export default function ManageMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);

  const fetchMessages = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await fetch("/api/messages", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setMessages(data);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    const token = localStorage.getItem("adminToken");
    await fetch(`/api/messages/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchMessages();
    setSelectedMsg(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">User Inquiries</h2>
          <p className="text-slate-500 text-sm mt-1">Manage contact form submissions from your visitors.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            layoutId={`msg-${msg.id}`}
            onClick={() => setSelectedMsg(msg)}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 cursor-pointer transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <MessageSquare size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {new Date(msg.created_at).toLocaleDateString()}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 truncate">{msg.name}</h3>
            <div className="text-slate-400 text-xs flex items-center mb-4 truncate">
              <Mail size={12} className="mr-1" /> {msg.email}
            </div>
            <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
              {msg.message}
            </p>
          </motion.div>
        ))}
      </div>

      {messages.length === 0 && (
         <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100 italic text-slate-400">
            Inbox is empty. No new messages.
         </div>
      )}

      {/* Message Detail Modal */}
      <AnimatePresence>
        {selectedMsg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMsg(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`msg-${selectedMsg.id}`}
              className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-60 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                    <div className="bg-blue-600 p-2 rounded-lg text-white">
                       <MessageSquare size={18} />
                    </div>
                    <h3 className="font-bold text-slate-900 uppercase tracking-tighter">Inquiry Details</h3>
                 </div>
                 <button onClick={() => setSelectedMsg(null)} className="p-2 hover:bg-slate-50 rounded-full">
                    <X />
                 </button>
              </div>

              <div className="p-8 space-y-8">
                <div className="flex flex-col md:flex-row gap-6">
                   <div className="flex-1 space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sender</label>
                      <div className="flex items-center text-slate-900 font-bold">
                         <User size={16} className="mr-2 text-blue-600" /> {selectedMsg.name}
                      </div>
                   </div>
                   <div className="flex-1 space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</label>
                      <div className="flex items-center text-slate-900 font-bold">
                         <Calendar size={16} className="mr-2 text-blue-600" /> {new Date(selectedMsg.created_at).toLocaleString()}
                      </div>
                   </div>
                </div>

                <div className="space-y-1">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Email</label>
                   <div className="flex items-center text-blue-600 font-bold">
                      <Mail size={16} className="mr-2" /> {selectedMsg.email}
                   </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Message Content</label>
                   <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</p>
                </div>

                <div className="pt-4 flex gap-4">
                   <a 
                    href={`mailto:${selectedMsg.email}`}
                    className="flex-grow bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all text-center flex items-center justify-center space-x-2"
                   >
                      <Mail size={18} />
                      <span>Reply via Email</span>
                   </a>
                   <button 
                    onClick={() => handleDelete(selectedMsg.id)}
                    className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all border border-red-100"
                   >
                      <Trash2 size={24} />
                   </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
