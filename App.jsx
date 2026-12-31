import { useEffect, useMemo, useState } from "react";
import {
  Home, ListChecks, Users, Wallet, Zap, Gift, ChevronRight,
  Copy, Check, CircleHelp, ShieldCheck, Trophy, Clock3, Flame,
  ArrowUpRight, Sparkles, UserRound, Menu
} from "lucide-react";

const tg = window.Telegram?.WebApp;

const tasks = [
  { id: 1, title: "Join our Telegram channel", detail: "Follow TaskPilot updates", reward: 250, icon: "📣", tag: "Social" },
  { id: 2, title: "Visit our community", detail: "Meet other TaskPilot members", reward: 150, icon: "👥", tag: "Community" },
  { id: 3, title: "Daily check-in", detail: "Come back every day", reward: 100, icon: "🎁", tag: "Daily" }
];

function formatCoins(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [coins, setCoins] = useState(1250);
  const [energy, setEnergy] = useState(80);
  const [taps, setTaps] = useState(0);
  const [claimed, setClaimed] = useState([]);
  const [copied, setCopied] = useState(false);

  const user = useMemo(() => {
    const u = tg?.initDataUnsafe?.user;
    return u || { first_name: "Pilot", username: "taskpilot_user" };
  }, []);

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor?.("#101a2b");
      tg.setBackgroundColor?.("#101a2b");
    }
  }, []);

  const displayName = user.first_name || "Pilot";
  const referralLink = `https://t.me/TaskPilot_Earning_Bot?start=${user.id || "demo_user"}`;

  function tapCoin() {
    if (energy <= 0) return;
    setCoins(v => v + 1);
    setEnergy(v => Math.max(0, v - 1));
    setTaps(v => v + 1);
    tg?.HapticFeedback?.impactOccurred("light");
  }

  function claimTask(task) {
    if (claimed.includes(task.id)) return;
    setClaimed(v => [...v, task.id]);
    setCoins(v => v + task.reward);
  }

  async function copyReferral() {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      tg?.showPopup?.({ title: "Referral link", message: referralLink, buttons: [{ type: "ok" }] });
    }
  }

  useEffect(() => {
    if (energy < 80) {
      const timer = setInterval(() => setEnergy(v => Math.min(80, v + 1)), 3000);
      return () => clearInterval(timer);
    }
  }, [energy]);

  const nav = [
    { id: "home", label: "Home", icon: Home },
    { id: "tasks", label: "Tasks", icon: ListChecks },
    { id: "invite", label: "Invite", icon: Users },
    { id: "wallet", label: "Wallet", icon: Wallet }
  ];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Zap size={20} fill="currentColor" /></div>
          <div><div className="brand-name">TaskPilot</div><div className="brand-sub">TAP • EARN • GROW</div></div>
        </div>
        <button className="avatar" onClick={() => setTab("wallet")} aria-label="Open profile">
          {(displayName[0] || "P").toUpperCase()}
        </button>
      </header>

      <section className="welcome">
        <div>
          <div className="eyebrow">WELCOME BACK</div>
          <h1>Hello, {displayName} <span className="wave">✦</span></h1>
          <p>Your next reward is one tap away.</p>
        </div>
        <div className="level-pill"><Trophy size={14}/> PILOT LEVEL 1</div>
      </section>

      {tab === "home" && <>
        <section className="balance-card">
          <div className="balance-glow"></div>
          <div className="balance-top"><span><Sparkles size={15}/> TOTAL COINS</span><span className="demo-tag">DEMO</span></div>
          <div className="balance-number">{formatCoins(coins)} <span>🪙</span></div>
          <div className="balance-foot"><span>Demo balance</span><span className="balance-note">Updated on this device</span></div>
          <div className="balance-line"><div style={{ width: `${Math.min(100, (coins % 2000) / 20)}%` }} /></div>
        </section>

        <section className="section-heading">
          <div><div className="eyebrow">EARN EVERY DAY</div><h2>Tap & collect</h2></div>
          <span className="live-pill"><i/> DEMO MODE</span>
        </section>

        <section className="tap-card">
          <div className="tap-meta"><span><Zap size={15}/> +1 COIN PER TAP</span><span>{taps} taps</span></div>
          <button className={`tap-button ${energy <= 0 ? "disabled" : ""}`} onClick={tapCoin} disabled={energy <= 0}>
            <div className="tap-ring"><div className="coin-face"><span>TP</span><Zap size={32} fill="currentColor"/></div></div>
            <strong>{energy > 0 ? "TAP TO EARN" : "OUT OF ENERGY"}</strong>
            <small>{energy > 0 ? "Tap the coin to collect rewards" : "Energy is recharging"}</small>
          </button>
          <div className="energy-row"><span><Flame size={16}/> ENERGY</span><strong>{energy}/80</strong></div>
          <div className="energy-track"><div style={{ width: `${energy / 80 * 100}%` }}/></div>
          <div className="energy-hint"><Clock3 size={12}/> Demo energy recharges automatically</div>
        </section>

        <section className="quick-grid">
          <button className="quick-card" onClick={() => setTab("tasks")}><div className="quick-icon purple"><Gift/></div><span><b>Daily tasks</b><small>Earn extra coins</small></span><ChevronRight size={17}/></button>
          <button className="quick-card" onClick={() => setTab("invite")}><div className="quick-icon green"><Users/></div><span><b>Invite friends</b><small>Grow your team</small></span><ChevronRight size={17}/></button>
        </section>
      </>}

      {tab === "tasks" && <section className="page-section">
        <div className="eyebrow">MORE WAYS TO EARN</div><h2>Available tasks</h2>
        <p className="muted">Complete demo tasks to see how rewards will work.</p>
        <div className="task-list">{tasks.map(task => {
          const done = claimed.includes(task.id);
          return <article className="task-card" key={task.id}>
            <div className="task-emoji">{task.icon}</div>
            <div className="task-info"><b>{task.title}</b><small>{task.detail}</small><span className="task-tag">{task.tag}</span></div>
            <div className="task-action"><b>+{task.reward}</b><button disabled={done} onClick={() => claimTask(task)}>{done ? <><Check size={13}/> Done</> : "Claim"}</button></div>
          </article>;
        })}</div>
        <div className="notice"><ShieldCheck size={18}/><span>Demo only: task completion is not verified by a server yet.</span></div>
      </section>}

      {tab === "invite" && <section className="page-section">
        <div className="eyebrow">BUILD YOUR CREW</div><h2>Invite & earn</h2>
        <p className="muted">Share your personal link with friends.</p>
        <div className="ref-hero"><div className="ref-art">👥</div><h3>Better together</h3><p>Invite friends to join your TaskPilot community. Referral rewards will be activated after backend integration.</p><div className="ref-stats"><div><b>0</b><small>Invited friends</small></div><div><b>0 🪙</b><small>Referral rewards</small></div></div></div>
        <div className="link-box"><span>{referralLink}</span><button onClick={copyReferral}>{copied ? <Check size={17}/> : <Copy size={17}/>}</button></div>
        <button className="primary-button" onClick={() => tg?.openTelegramLink?.(`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent("Join me on TaskPilot!")}`) || copyReferral()}>Share invite link <ArrowUpRight size={17}/></button>
        <div className="notice"><CircleHelp size={18}/><span>Referral attribution and rewards will be verified securely by the backend in Phase 3.</span></div>
      </section>}

      {tab === "wallet" && <section className="page-section">
        <div className="eyebrow">YOUR ACCOUNT</div><h2>Wallet</h2>
        <div className="wallet-card"><span>AVAILABLE DEMO BALANCE</span><strong>{formatCoins(coins)} 🪙</strong><small>Not real money • Demo points only</small></div>
        <div className="profile-card"><div className="profile-avatar">{(displayName[0] || "P").toUpperCase()}</div><div><b>{displayName}</b><small>@{user.username || "telegram_user"}</small><small>Telegram account preview</small></div></div>
        <h3 className="subheading">Recent activity</h3>
        <div className="activity-row"><div className="activity-icon"><Zap size={17}/></div><span><b>Tap rewards</b><small>{taps} demo taps</small></span><strong>+{taps} 🪙</strong></div>
        <div className="activity-row"><div className="activity-icon"><Gift size={17}/></div><span><b>Task rewards</b><small>{claimed.length} demo tasks claimed</small></span><strong>+{claimed.reduce((sum,id) => sum + (tasks.find(t => t.id === id)?.reward || 0), 0)} 🪙</strong></div>
        <div className="notice"><ShieldCheck size={18}/><span>Withdrawals are not enabled in this frontend demo. Real withdrawals require server-side balance checks and admin approval.</span></div>
      </section>}

      <footer className="bottom-nav">{nav.map(item => {
        const Icon = item.icon;
        return <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>;
      })}</footer>
      <div className="bottom-safe"></div>
    </main>
  );
}