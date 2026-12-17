import { useState } from 'react';
import { Send } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Conversation, RoutingGroup } from '../types/portal';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';

export function CommunicationPage() {
  const { conversations, setConversations } = usePortal();
  const { showToast } = useToast();
  const [selected, setSelected] = useState<Conversation | null>(conversations[0] || null);
  const [reply, setReply] = useState('');

  const handleSend = () => {
    if (!selected || !reply.trim()) return;
    const msg = { id: `m-${Date.now()}`, sender: 'RG Enterprise Operator', time: 'Just now', text: reply.trim() };
    const updated = { ...selected, messages: [...selected.messages, msg], status: 'Routed' as const };
    setConversations((prev) => prev.map((c) => (c.id === selected.id ? updated : c)));
    setSelected(updated);
    setReply('');
    showToast('Recorded response in demo communication log');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Communication Center</h2>
        <p className="text-xs text-slate-500">Unified inbox consolidating Google Voice, Gmail, WhatsApp, and Internal Notes (demo labels only).</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-100 px-4 py-3 text-xs font-semibold text-slate-700">All Conversations ({conversations.length})</div>
          <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full text-left p-3.5 hover:bg-slate-50 transition-colors ${selected?.id === c.id ? 'bg-slate-50 border-l-2 border-slate-900' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">{c.participantName}</span>
                  <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Badge variant="outline">{c.channel}</Badge>
                  <span>• {c.routingGroup}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between min-h-[420px]">
          {selected ? (
            <>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{selected.participantName} ({selected.participantType})</h3>
                    <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <Badge variant={businessVariant(selected.business)}>{selected.business}</Badge>
                      <span>Channel: {selected.channel}</span>
                    </div>
                  </div>
                  <select
                    value={selected.routingGroup}
                    onChange={(e) => {
                      const val = e.target.value as RoutingGroup;
                      setConversations((prev) => prev.map((c) => (c.id === selected.id ? { ...c, routingGroup: val } : c)));
                      setSelected({ ...selected, routingGroup: val });
                      showToast(`Routed to ${val}`);
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                  >
                    {['Business Operations', 'Customer Relations', 'Marketing / Administration', 'Website / Development'].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div className="my-4 space-y-3 max-h-64 overflow-y-auto">
                  {selected.messages.map((m) => (
                    <div key={m.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs">
                      <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                        <span className="font-semibold text-slate-700">{m.sender}</span>
                        <span>{m.time}</span>
                      </div>
                      <p className="text-slate-700">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-3">
                <input value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Prepare response (recorded locally in demo)..." className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
                <button onClick={handleSend} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">
                  <Send className="h-3.5 w-3.5" /> Record Reply
                </button>
              </div>
            </>
          ) : (
            <div className="text-xs text-slate-400">Select a conversation to view details.</div>
          )}
        </div>
      </div>
    </div>
  );
}
