import { useState } from "react";
import { SendIcon } from "../shared/TopBar";

const INITIAL_CHATS = [
  { mine: false, from: "Admin", time: "9:35am", text: "Please prioritise complaint #3204 — water supply issue." },
  { mine: true,  from: "Water Supply", time: "9:40am", text: "Acknowledged. Team dispatched to Ward 7 Block B." },
];

export default function DeptComms() {
  const [adminChats, setAdminChats] = useState(INITIAL_CHATS);
  const [chatMsg, setChatMsg] = useState("");

  const sendChat = () => {
    if (!chatMsg.trim()) return;
    setAdminChats(prev => [...prev, { mine: true, from: "Water Supply", time: "Just now", text: chatMsg.trim() }]);
    setChatMsg("");
  };

  return (
    <div className="panel active">
      <div className="page-intro"><h2>Communications</h2><p>Message admin and reply to citizens</p></div>
      <div className="grid-2">
        {/* Admin Chat */}
        <div className="card">
          <div className="card-hd"><span className="card-title">Message Admin</span></div>
          <div className="chat-list">
            {adminChats.map((msg, i) => (
              <div className={`chat-msg${msg.mine ? " mine" : ""}`} key={i}>
                <div className={`user-av ${msg.mine ? "amber" : "red"}`} style={{ width: 26, height: 26, fontSize: 9, borderRadius: 7 }}>{msg.mine ? "WS" : "AD"}</div>
                <div>
                  <div className={`chat-bubble${msg.mine ? " mine" : ""}`}>{msg.text}</div>
                  <div className={`chat-meta${msg.mine ? " mine" : ""}`}>{msg.from} · {msg.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="chat-input-row">
            <input className="chat-in" placeholder="Type to admin…" value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} />
            <button className="chat-send" onClick={sendChat}><SendIcon /></button>
          </div>
        </div>

        {/* Citizen Chat */}
        <div className="card">
          <div className="card-hd"><span className="card-title">Citizen — Complaint #3204</span></div>
          <div className="chat-list">
            <div className="chat-msg">
              <div className="user-av blue" style={{ width: 26, height: 26, fontSize: 9, borderRadius: 7 }}>RM</div>
              <div><div className="chat-bubble">It's been 6 hours. Any update on water supply?</div><div className="chat-meta">Rahul M. · 3:00pm</div></div>
            </div>
            <div className="chat-msg mine">
              <div className="user-av amber" style={{ width: 26, height: 26, fontSize: 9, borderRadius: 7 }}>WS</div>
              <div><div className="chat-bubble mine">Hello Rahul, team is on-site. Supply restored by evening.</div><div className="chat-meta mine">You · 3:10pm</div></div>
            </div>
          </div>
          <div className="chat-input-row">
            <input className="chat-in" placeholder="Reply to citizen…" />
            <button className="chat-send"><SendIcon /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
