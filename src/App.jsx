import { useState, useEffect, useRef } from "react";

// ============================================================
// DONNÉES INITIALES
// ============================================================
const CATEGORIES = ["U13", "U15", "U17", "U20", "D3"];
const POSITIONS = ["Gardien", "Défenseur", "Milieu", "Attaquant"];
const NATIONALITES = ["Gabonaise", "Camerounaise", "Congolaise", "Ivoirienne", "Sénégalaise", "Nigériane", "Française", "Autre"];

function generateId(prefix = "GAB") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
}

function generateLicenseNumber(cat, year, seq) {
  return `GAB-${cat}-${year}-${String(seq).padStart(4, "0")}`;
}

function calculateAge(dob) {
  if (!dob) return "-";
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function generateQRData(player) {
  return `https://sousligues-gabon.ga/joueur/${player.id}`;
}

const initialState = {
  teams: [
    {
      id: "t1", name: "AS Libreville", category: "U17", logo: null,
      color1: "#006B3F", color2: "#FCD116",
      coach: "Jean-Pierre Ondo", coachAdj: "Marcel Nzé",
      terrain: "Stade d'Angondjé", status: "Actif"
    },
    {
      id: "t2", name: "FC Owendo", category: "U17", logo: null,
      color1: "#003DA5", color2: "#FFFFFF",
      coach: "Robert Moubamba", coachAdj: "Théodore Ékomi",
      terrain: "Terrain Municipal Owendo", status: "Actif"
    },
    {
      id: "t3", name: "Sporting Akanda", category: "U15", logo: null,
      color1: "#C8102E", color2: "#FFD700",
      coach: "Alain Nguema", coachAdj: "Parfait Obiang",
      terrain: "Terrain Akanda", status: "Actif"
    },
    {
      id: "t4", name: "Jeunesse Ntoum", category: "U15", logo: null,
      color1: "#FF6B00", color2: "#000000",
      coach: "Serge Mombo", coachAdj: "Denis Assa",
      terrain: "Stade de Ntoum", status: "Actif"
    },
  ],
  players: [
    {
      id: "p1", nom: "Ondo", prenom: "Christophe", dob: "2008-03-15",
      nationalite: "Gabonaise", teamId: "t1", category: "U17",
      position: "Attaquant", piedFort: "Droit",
      license: "GAB-U17-2024-0001", photo: null,
      createdAt: "2024-01-10", status: "Actif",
      buts: 8, passes: 3, cartonsJ: 1, cartonsR: 0, matchsJoues: 12
    },
    {
      id: "p2", nom: "Nzamba", prenom: "Kevin", dob: "2007-07-22",
      nationalite: "Gabonaise", teamId: "t1", category: "U17",
      position: "Milieu", piedFort: "Gauche",
      license: "GAB-U17-2024-0002", photo: null,
      createdAt: "2024-01-10", status: "Actif",
      buts: 5, passes: 7, cartonsJ: 2, cartonsR: 0, matchsJoues: 12
    },
    {
      id: "p3", nom: "Moubamba", prenom: "Ariel", dob: "2008-11-05",
      nationalite: "Gabonaise", teamId: "t2", category: "U17",
      position: "Défenseur", piedFort: "Droit",
      license: "GAB-U17-2024-0003", photo: null,
      createdAt: "2024-01-12", status: "Actif",
      buts: 1, passes: 2, cartonsJ: 3, cartonsR: 1, matchsJoues: 10
    },
    {
      id: "p4", nom: "Nguema", prenom: "Patrick", dob: "2009-05-18",
      nationalite: "Gabonaise", teamId: "t3", category: "U15",
      position: "Attaquant", piedFort: "Droit",
      license: "GAB-U15-2024-0001", photo: null,
      createdAt: "2024-02-01", status: "Actif",
      buts: 11, passes: 4, cartonsJ: 1, cartonsR: 0, matchsJoues: 11
    },
  ],
  matches: [
    {
      id: "m1", category: "U17", journee: 5, homeId: "t1", awayId: "t2",
      date: "2024-11-16", heure: "15:00", terrain: "Stade d'Angondjé",
      status: "Terminé", scoreHome: 3, scoreAway: 1,
      buteurs: [
        { playerId: "p1", minute: 23, type: "normal" },
        { playerId: "p1", minute: 67, type: "normal" },
        { playerId: "p2", minute: 78, type: "penalty" },
      ],
      passeurs: [{ playerId: "p2", minute: 23 }],
      cartonsJ: [{ playerId: "p3", minute: 45 }],
      cartonsR: [{ playerId: "p3", minute: 88 }],
      arbitre: "Jean-Claude Mba"
    },
    {
      id: "m2", category: "U15", journee: 4, homeId: "t3", awayId: "t4",
      date: "2024-11-16", heure: "10:00", terrain: "Terrain Akanda",
      status: "Terminé", scoreHome: 2, scoreAway: 0,
      buteurs: [
        { playerId: "p4", minute: 12, type: "normal" },
        { playerId: "p4", minute: 55, type: "normal" },
      ],
      passeurs: [],
      cartonsJ: [], cartonsR: [],
      arbitre: "Alain Ndoumbe"
    },
    {
      id: "m3", category: "U17", journee: 6, homeId: "t2", awayId: "t1",
      date: "2024-11-23", heure: "15:00", terrain: "Terrain Municipal Owendo",
      status: "Programmé", scoreHome: null, scoreAway: null,
      buteurs: [], passeurs: [], cartonsJ: [], cartonsR: [],
      arbitre: "Pierre Ogandaga"
    },
  ],
  suspensions: [],
  seasons: [{ id: "s1", name: "2024/2025", active: true }],
  playerSeq: { U13: 1, U15: 2, U17: 4, U20: 1, D3: 1 }
};

// Compute classement
function computeClassement(teams, matches, category) {
  const catTeams = teams.filter(t => t.category === category);
  const catMatches = matches.filter(m => m.category === category && m.status === "Terminé");
  const table = {};
  catTeams.forEach(t => {
    table[t.id] = { team: t, mj: 0, g: 0, n: 0, p: 0, bp: 0, bc: 0, pts: 0 };
  });
  catMatches.forEach(m => {
    if (!table[m.homeId] || !table[m.awayId]) return;
    const h = table[m.homeId]; const a = table[m.awayId];
    h.mj++; a.mj++;
    h.bp += m.scoreHome; h.bc += m.scoreAway;
    a.bp += m.scoreAway; a.bc += m.scoreHome;
    if (m.scoreHome > m.scoreAway) { h.g++; h.pts += 3; a.p++; }
    else if (m.scoreHome < m.scoreAway) { a.g++; a.pts += 3; h.p++; }
    else { h.n++; a.n++; h.pts += 1; a.pts += 1; }
  });
  return Object.values(table).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if ((b.bp - b.bc) !== (a.bp - a.bc)) return (b.bp - b.bc) - (a.bp - a.bc);
    return b.bp - a.bp;
  });
}

// Compute suspensions from red cards & accumulated yellows
function computeSuspensions(players, matches) {
  const suspended = [];
  players.forEach(p => {
    if (p.cartonsR > 0) {
      suspended.push({ player: p, reason: "Carton Rouge", matches: 1 });
    }
    // 2 yellow in 2 consecutive matches
    const pMatches = matches.filter(m =>
      m.status === "Terminé" && m.cartonsJ.some(c => c.playerId === p.id)
    ).sort((a, b) => new Date(b.date) - new Date(a.date));
    if (pMatches.length >= 2) {
      const last2 = pMatches.slice(0, 2);
      if (last2.every(m => m.cartonsJ.some(c => c.playerId === p.id))) {
        if (!suspended.find(s => s.player.id === p.id)) {
          suspended.push({ player: p, reason: "2 Cartons Jaunes consécutifs", matches: 1 });
        }
      }
    }
  });
  return suspended;
}

// QR Code SVG simple (matrix)
function QRCodeSVG({ data, size = 80, dark = false }) {
  const hash = data.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const grid = 21;
  const cells = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const isCorner = (r < 7 && c < 7) || (r < 7 && c >= grid - 7) || (r >= grid - 7 && c < 7);
      const val = isCorner ? 1 : ((hash * (r + 1) * (c + 1)) % 3 === 0 ? 1 : 0);
      cells.push({ r, c, v: val });
    }
  }
  const cell = size / grid;
  const bg = dark ? "#1a1f3a" : "white";
  const fg = dark ? "#ffffff" : "#1a1a2e";
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg" style={{ borderRadius: "6px" }}>
      <rect width={size} height={size} fill={bg} />
      {cells.map(({ r, c, v }) => v ? (
        <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill={fg} />
      ) : null)}
    </svg>
  );
}

// ============================================================
// COMPOSANTS UI
// ============================================================
function Badge({ children, color = "green" }) {
  const colors = {
    green: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    red: "bg-red-500/20 text-red-300 border border-red-500/30",
    yellow: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
    blue: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    gray: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
    orange: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colors[color] || colors.gray}`}>
      {children}
    </span>
  );
}

function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
      <div className={`relative rounded-2xl shadow-2xl w-full ${wide ? "max-w-3xl" : "max-w-lg"} max-h-[90vh] overflow-y-auto`}
        style={{ background: "linear-gradient(145deg,#1a1f3a,#0f1628)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="mb-3">
      {label && <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">{label}</label>}
      <input {...props} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/60 focus:bg-white/8 transition-all text-sm" />
    </div>
  );
}

function Select({ label, children, ...props }) {
  return (
    <div className="mb-3">
      {label && <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">{label}</label>}
      <select {...props} className="w-full bg-[#1a1f3a] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/60 transition-all text-sm">
        {children}
      </select>
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", small, className = "", disabled }) {
  const base = "rounded-xl font-semibold transition-all inline-flex items-center gap-2 disabled:opacity-40";
  const size = small ? "px-3 py-1.5 text-xs" : "px-5 py-2.5 text-sm";
  const variants = {
    primary: "bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20",
    danger: "bg-red-500/80 hover:bg-red-500 text-white",
    ghost: "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10",
    yellow: "bg-yellow-500 hover:bg-yellow-400 text-black font-bold",
  };
  return (
    <button disabled={disabled} onClick={onClick} className={`${base} ${size} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

// ============================================================
// PAGE: DASHBOARD
// ============================================================
function Dashboard({ state, dispatch }) {
  const suspensions = computeSuspensions(state.players, state.matches);
  const weekMatches = state.matches.filter(m => {
    const d = new Date(m.date);
    const now = new Date();
    const diff = Math.abs(d - now) / (1000 * 3600 * 24);
    return diff <= 7;
  });

  const totalPlayers = state.players.length;
  const totalTeams = state.teams.length;
  const totalMatches = state.matches.filter(m => m.status === "Terminé").length;

  const topButeurs = [...state.players].sort((a, b) => b.buts - a.buts).slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Équipes", value: totalTeams, icon: "🏟️", color: "from-emerald-600/30 to-emerald-800/20" },
          { label: "Joueurs Licenciés", value: totalPlayers, icon: "👤", color: "from-blue-600/30 to-blue-800/20" },
          { label: "Matchs Joués", value: totalMatches, icon: "⚽", color: "from-yellow-600/30 to-yellow-800/20" },
          { label: "Suspensions", value: suspensions.length, icon: "🚨", color: "from-red-600/30 to-red-800/20" },
        ].map((s, i) => (
          <div key={i} className={`rounded-2xl p-5 bg-gradient-to-br ${s.color} border border-white/10`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-3xl font-black text-white">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Matchs du week-end par catégorie */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-6 bg-emerald-500 rounded-full inline-block"></span>
          Matchs de la Semaine
        </h2>
        {CATEGORIES.map(cat => {
          const catMatches = weekMatches.filter(m => m.category === cat);
          if (!catMatches.length) return null;
          return (
            <div key={cat} className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge color={cat === "U13" ? "blue" : cat === "U15" ? "green" : cat === "U17" ? "yellow" : cat === "U20" ? "orange" : "red"}>{cat}</Badge>
              </div>
              <div className="grid gap-2">
                {catMatches.map(m => {
                  const home = state.teams.find(t => t.id === m.homeId);
                  const away = state.teams.find(t => t.id === m.awayId);
                  return (
                    <div key={m.id} className="rounded-xl p-4 flex items-center gap-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex-1 text-right">
                        <div className="font-bold text-white">{home?.name}</div>
                        <div className="text-xs text-gray-400">{home?.terrain}</div>
                      </div>
                      <div className="text-center px-4">
                        {m.status === "Terminé" ? (
                          <div className="text-2xl font-black text-white">{m.scoreHome} - {m.scoreAway}</div>
                        ) : (
                          <div>
                            <div className="text-emerald-400 font-bold text-sm">{m.heure}</div>
                            <div className="text-xs text-gray-500">{m.date}</div>
                          </div>
                        )}
                        <Badge color={m.status === "Terminé" ? "gray" : "green"}>{m.status}</Badge>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-bold text-white">{away?.name}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Classements rapides + Top buteurs */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Buteurs */}
        <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">🥇 Top Buteurs</h3>
          {topButeurs.map((p, i) => {
            const team = state.teams.find(t => t.id === p.teamId);
            return (
              <div key={p.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${i === 0 ? "bg-yellow-500 text-black" : i === 1 ? "bg-gray-400 text-black" : i === 2 ? "bg-orange-600 text-white" : "bg-white/10 text-gray-400"}`}>{i + 1}</span>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{p.prenom} {p.nom}</div>
                  <div className="text-xs text-gray-500">{team?.name} · {p.category}</div>
                </div>
                <div className="text-emerald-400 font-black text-lg">{p.buts}</div>
                <span className="text-xs text-gray-500">buts</span>
              </div>
            );
          })}
        </div>

        {/* Suspensions */}
        <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">🚨 Joueurs Suspendus</h3>
          {suspensions.length === 0 ? (
            <div className="text-gray-500 text-sm text-center py-4">Aucune suspension active</div>
          ) : suspensions.map((s, i) => {
            const team = state.teams.find(t => t.id === s.player.teamId);
            return (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">🚫</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{s.player.prenom} {s.player.nom}</div>
                  <div className="text-xs text-gray-500">{team?.name}</div>
                </div>
                <Badge color="red">{s.reason}</Badge>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PAGE: ÉQUIPES
// ============================================================
function Teams({ state, dispatch }) {
  const [showForm, setShowForm] = useState(false);
  const [editTeam, setEditTeam] = useState(null);
  const [form, setForm] = useState({ name: "", category: "U17", coach: "", coachAdj: "", terrain: "", color1: "#006B3F", color2: "#FCD116", status: "Actif" });

  const openAdd = () => { setEditTeam(null); setForm({ name: "", category: "U17", coach: "", coachAdj: "", terrain: "", color1: "#006B3F", color2: "#FCD116", status: "Actif" }); setShowForm(true); };
  const openEdit = (t) => { setEditTeam(t); setForm({ ...t }); setShowForm(true); };

  const save = () => {
    if (!form.name) return;
    if (editTeam) {
      dispatch({ type: "UPDATE_TEAM", payload: { ...editTeam, ...form } });
    } else {
      dispatch({ type: "ADD_TEAM", payload: { ...form, id: generateId("T"), logo: null } });
    }
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-white">Équipes</h2>
        <Btn onClick={openAdd}>+ Nouvelle Équipe</Btn>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.teams.map(team => {
          const players = state.players.filter(p => p.teamId === team.id);
          return (
            <div key={team.id} className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="h-3" style={{ background: `linear-gradient(90deg, ${team.color1}, ${team.color2})` }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-2 font-black"
                      style={{ background: `linear-gradient(135deg, ${team.color1}33, ${team.color2}33)`, border: `2px solid ${team.color1}55` }}>
                      {team.name.charAt(0)}
                    </div>
                    <h3 className="font-bold text-white text-lg">{team.name}</h3>
                  </div>
                  <Badge color={team.status === "Actif" ? "green" : "red"}>{team.status}</Badge>
                </div>
                <Badge color="blue">{team.category}</Badge>
                <div className="mt-3 space-y-1 text-xs text-gray-400">
                  <div>👨‍💼 <span className="text-gray-300">{team.coach || "-"}</span></div>
                  <div>🤝 <span className="text-gray-300">{team.coachAdj || "-"}</span></div>
                  <div>🏟️ <span className="text-gray-300">{team.terrain || "-"}</span></div>
                  <div>👥 <span className="text-white font-semibold">{players.length} joueurs</span></div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Btn small variant="ghost" onClick={() => openEdit(team)}>✏️ Modifier</Btn>
                  <Btn small variant="danger" onClick={() => dispatch({ type: "DELETE_TEAM", payload: team.id })}>🗑️</Btn>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={showForm} onClose={() => setShowForm(false)} title={editTeam ? "Modifier l'Équipe" : "Nouvelle Équipe"}>
        <Input label="Nom de l'équipe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ex: AS Libreville" />
        <Select label="Catégorie" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </Select>
        <Input label="Entraîneur Principal" value={form.coach} onChange={e => setForm({ ...form, coach: e.target.value })} />
        <Input label="Entraîneur Adjoint" value={form.coachAdj} onChange={e => setForm({ ...form, coachAdj: e.target.value })} />
        <Input label="Terrain" value={form.terrain} onChange={e => setForm({ ...form, terrain: e.target.value })} />
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Couleur 1</label>
            <input type="color" value={form.color1} onChange={e => setForm({ ...form, color1: e.target.value })}
              className="w-full h-10 rounded-xl border border-white/10 bg-transparent cursor-pointer" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Couleur 2</label>
            <input type="color" value={form.color2} onChange={e => setForm({ ...form, color2: e.target.value })}
              className="w-full h-10 rounded-xl border border-white/10 bg-transparent cursor-pointer" />
          </div>
        </div>
        <Select label="Statut" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option>Actif</option><option>Suspendu</option><option>Disqualifié</option>
        </Select>
        <div className="flex gap-3 justify-end mt-4">
          <Btn variant="ghost" onClick={() => setShowForm(false)}>Annuler</Btn>
          <Btn onClick={save}>💾 Enregistrer</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ============================================================
// PAGE: JOUEURS & LICENCES
// ============================================================
function PlayerCard({ player, team, onPrint }) {
  const age = calculateAge(player.dob);
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="h-2" style={{ background: `linear-gradient(90deg, ${team?.color1 || "#006B3F"}, ${team?.color2 || "#FCD116"})` }} />
      <div className="p-4">
        <div className="flex gap-3">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center text-2xl border border-white/10 flex-shrink-0">
            {player.photo ? <img src={player.photo} className="w-full h-full object-cover rounded-xl" /> : "👤"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-white text-sm truncate">{player.prenom} {player.nom}</div>
            <div className="text-xs text-gray-400 mt-0.5">{team?.name}</div>
            <div className="flex gap-1 mt-1 flex-wrap">
              <Badge color="blue">{player.category}</Badge>
              <Badge color="gray">{player.position}</Badge>
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/5 rounded-lg p-2">
            <div className="text-emerald-400 font-black text-lg">{player.buts}</div>
            <div className="text-xs text-gray-500">⚽</div>
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <div className="text-blue-400 font-black text-lg">{player.passes}</div>
            <div className="text-xs text-gray-500">🅰️</div>
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <div className="text-yellow-400 font-black text-lg">{player.cartonsJ}</div>
            <div className="text-xs text-gray-500">🟨</div>
          </div>
        </div>
        <div className="mt-2 text-xs text-gray-500 truncate">🪪 {player.license}</div>
        <div className="flex gap-2 mt-3">
          <Btn small onClick={() => onPrint(player)}>🖨️ Licence</Btn>
        </div>
      </div>
    </div>
  );
}

const FEGAFOOT_LOGO = "data:image/png;base64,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";

function LicensePrint({ player, team, onClose }) {
  const age = calculateAge(player.dob);
  const qrData = generateQRData(player);
  const printRef = useRef();

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const win = window.open("", "_blank");
    win.document.write(`<html><head><title>Licence - ${player.prenom} ${player.nom}</title>
    <style>
      body { margin: 0; font-family: 'Arial', sans-serif; }
      .card { width: 85.6mm; height: 54mm; background: linear-gradient(135deg, #0a0e27, #1a1f3a); color: white; border-radius: 8px; overflow: hidden; position: relative; }
      .stripe { height: 8px; background: linear-gradient(90deg, ${team?.color1 || "#006B3F"}, ${team?.color2 || "#FCD116"}); }
      .content { display: flex; padding: 8px; gap: 8px; }
      .photo { width: 35mm; height: 40mm; background: #2a2f4a; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 30px; }
      .info { flex: 1; }
      .name { font-size: 11pt; font-weight: bold; }
      .cat { font-size: 8pt; color: #aaa; margin: 2px 0; }
      .field { font-size: 7pt; margin: 1px 0; }
      .license-num { font-size: 7pt; color: #4ade80; font-weight: bold; margin-top: 4px; }
      .back { margin-top: 10px; width: 85.6mm; height: 54mm; background: #fff; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 8px; box-sizing: border-box; }
    </style></head><body>${content}</body></html>`);
    win.document.close();
    win.print();
  };

  return (
    <div>
      <div ref={printRef}>
        {/* Recto */}
        <div style={{ width: "85.6mm", height: "54mm", background: "linear-gradient(135deg, #0a0e27, #1a1f3a)", color: "white", borderRadius: "8px", overflow: "hidden", position: "relative", margin: "0 auto 10px" }}>
          <div style={{ height: "8px", background: `linear-gradient(90deg, ${team?.color1 || "#006B3F"}, ${team?.color2 || "#FCD116"})` }} />
          <div style={{ display: "flex", padding: "8px", gap: "8px", height: "calc(100% - 8px)" }}>
            <div style={{ width: "33mm", height: "38mm", background: "#2a2f4a", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", flexShrink: 0 }}>
              {player.photo ? <img src={player.photo} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px" }} /> : "👤"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "3px" }}><img src="data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAH0AfQDASIAAhEBAxEB/8QAHQABAAEFAQEBAAAAAAAAAAAAAAUDBAYHCAIBCf/EAEUQAAICAQIEAwUFBgQEBQQDAAABAgMEBREGEiExB0FREyJhcYEUMpGhsQgVI0LB0VJi4fAkM3KSFkNTsvE0Y3OiZILS/8QAHAEBAAIDAQEBAAAAAAAAAAAAAAQFAQMGAgcI/8QAPxEAAgIBAgMFBQYDBgYDAAAAAAECAwQFERIhMQYTQVFxFCIyYYGRobHB0fAzQlIHFSNDcuEkNFNiovGCksL/2gAMAwEAAhEDEQA/AOMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1OE4bc8XHdKS3XdPzAPIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK+n4tubnUYlKbsumoRSXm2Zl4qaKtP/d+VTH+F7FY8n26xXTp8ty58G9AtzNRlqrqlNwfsceKT3lOXRtfjt9Tc/jpwEsXSsbB9ny/acODU9t4rIguv49PxZU5OqU0ZdePJ85blJlZdkclTj/Dhyl/8v05HKwPd9VlF06bYuNkJOMk/Jo8FsXYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAL/AEDS8nWNUpwcaPvTfvS8oR82y3wMTIzsuvExapW3WPaMUb+8IuALvtNWlYUVbmZDUsq/bpCC7/ReXq/mRMzMrxKnZY9kkQM7M7hKFa3nLkl+fobE8A+EcTHsjqli9jpukR9xyXSU9nu2/h3bMwrzKfEvhLWMGuytZmJlynitrrybtw37bJrdbkT4sa1g8L8MU8E6PZHd1/8AFTb3lGHR9fjLu/h8zVXhDx3XgcQPVMX+JTTbKi+Cf369+/z818jlMXs5ka3hW6q943N70rx4Y8//ACNcJQwo+yT96L/iP5y/Q1x4t8MXUZNms0VOOz5cuvbrGSe3N/RmuDt7xi4VxdRw3xXpMY5WFlwTy4wScdmvv9PLyfo/qck8ecLXaFlyyceLnp9sv4c+/I3/ACv+jLrQ9WhqFCb5SXJrxTXVHnFnPFteFe+a+F/1LwMXABeFqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC70nTczVc2GJg0yttl+EV6t+SJrhPg/UddlG6SeNhb9bpLrL/pXn8zeXhpwBPKt/d2gYiUVs8jJnt0XrJv8kQc3UKcOtzslskVWXqSrn3FC47H0S8PUhPDLgOePkVYOBR9s1TI6WWpfdXnt6RX5m/M+/SPCzheVGPOvK1zKW6b2Um3ulJrygmui82fNU1Hh3wu0iWDp8Y5et3VptyW7b9ZNdl5pef5nOfibx1fDIuvy8l5eq3reKnvtCO/5L4FDpul3dpbPbM1OGJF8l0dj8OXka6apYU22+PJl1fhBfqRHi3xdk3XX4zyHfm5e8sq1vqk/L4b/oYFwprNmiarHKiuaqS5bY+sf7kblX3ZWRPIyLHZbY+aUn5spHbWZUnap1+6o7cKXgl0J9WLGFThLnv1+Z2J4M8f42NTXpGpXV36JmxarnLblq5u+/8AlfX5P6lTxZ8PqtPptzsKpZWi5SbshtuqU+3zi9+j8jmLgbimek3Rw8yblgzfd7v2T9V8Dp3wv8R68PFr0nXprM0W6vau2Uef2UWui22blH4eRzmu6FbKx6vpK9//ADK1/N/3R+ZBtrhOKxcp7f0T8vkzmXjfg3J0WyWXhKeRgNt7pbyq+Evh8TETtvj/AMOlDHetcMxWXp9sfaWUJpuMX5x/xR28u6Oc+MPD+F8p5uh8tdj6yxn0jL15X5fJnnSdbo1Cvii9muqfVP5oxXnW4dix87k/CXg/qawBUyaLsa+dGRVOq2D2lGS2aZTLsuU9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeqq7LZqFUJTk+0YrdsA8gynRuBNe1DllbTHCqf8172fbyj3M64d8PNKxrIK6qzUsltJRlFtb/AAiu/wBdyPbk1VLeTKzJ1fFo5cXE/JczWOhcP6rrNijg4spQ32dsvdhH5s2Zwn4e4OHfXPJjLUsxvaEFHeKfwj5s3Twv4V63m1xnnRr0nDUd/fS5tvRRXb16tE/Zr3AfAdbq0eiOr6tD3Hcmm0/PefZL4RTOcs16zMs9n06t2z8o9F6y6IizjnZceK19zX8/ifp4kVwh4aWzpjqXE9sdM06tbuqUlGbXx36RX5/IueLPEfTtGwP3HwPTXRVXvGWVye6vVxT6t/F/ma28SfE3Kz3Keuaj7LHb5qsOp+6uvTaO/V/FmluJuNM7U06MNyxMZrZpP3pfXyXyLTD7KQhOOTrc+8muarj8Kfz8/wB9TZiwjXF14EeFPrN/E/QynjbjqNVlteHe8vOsbdl0pcyi/i/N9zV+Tfdk3zvvslZZN7ylJ9WUwdBk5U72t+SXRLoixx8aFC2j1fV+LAAIxIBkvCHFeTotiov578J94b9YfFf2MaBspunTNTg9mjXbVC2LjNbo6k8MPErL0eELNOyY5um2PmtxpS7Pbyf8r/sbMzdF4S8Q8Weo8P5NeDqzXPZVLo2+204b/mvzOHNJ1TO0rIV+FfKuX8y8pL0aNn8HeIVEsmqyeRPTM6DXJZGeyb+D8vqQdT0DC1ez2mmXcZP9S+GX+pFfOudNfdWx7yryfVehm3iBwBZXN4vEWlyg02qsmK77f4Z+fy/E0/xF4f6ngc12nv7dQt+iW1kfmvP6HUnDXipRmYMNM4wwK9QxJpJ5EYqTa8nKL79fNbP4F7n+H2i8Q41mqcF6tTKDW7xpttJ+m/ePyaOdsz9R0WXdarU4rwmucH9fD6kOnGuqXFp1nHH+iXxL9/I4eshOubhZGUJRezjJbNM8nSHHXAEq5qniLRXVN/cvS2f0mu/y3ZrDWvDXKqUrNKy43r/07Vyy/Hsy+xtRoyYKcJJpkinWaXLu7065eT/X9djXwL7U9I1PTJuOdhXUbfzSj7r+T7FiTt9y2jKMlvF7oAAHoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAElw1pb1rWqNNVyp9rv77W+2yb/AKEaZD4cz5OM9PfrKS/GLPM3tFtGnJnKFM5R6pP8DPNK8NtIqsi8ieTmz33UPup/RdTZvCHhnquTWlpWhQwqW9/a2wVa+fVbs2L+z/XVHTdXyZVxco2QSk4rdJRb23+prTj/AMctaxLOSzOeBCxP2dGLUuZrt95rf80cfVk6pq2Vdj4nDFVbcUpPlz6bJdWUVOH7Rj15GZbKXHvtGPLp9xn+L4ZaTpOM8vizX6qIxW7hVJRW3pu1u/ojzd4gcH8N47xuFNDjkXQ6LItgop/FyfvP8jmLXPE7LzZztpx7J3z73ZNvO/w/1MQ1PiLWdRUo5WdY4S7wj7sfwRa09lcRvi1G+V78l7kPR+LLHHodK/4aqNfzfvSN9eIPi5lZtjWp6w4Qa93ExG1FfNJ9e3m2ak13j7NyVOnTali1vorJdZ7fovzMOqh7SzZy2XeUn5IWVuCT3Ti13R0tV8carucSCrh5RW339TcsKEpcdr45eb/Q+5F92RY7L7bLZvvKcm3+ZTAI5MAPsU5PZJtvyR7dfL96S39E9wCmD709WOnqwD4D3GKfeW30E65RSb2aa33T3/8AgA8AAAmtC4m1XSJr2V8rafOq1uUfp6Gw+FfE2mi6FiycnSspP79c3y/ivL5mokt3sipKtKLamnJd0v7/AO+5Kry7IQdb96L8HzRFtw6rXxbbPzXJnZPDPjFbkY8MfXcPE1fE2UZ21pcz+LX3X8uhM1aT4ccY2OzSs+Wk5kv/ACHtBN+qi+j7+TOIcHNy8G5W4mRZTNecJbGTaVx9q+LtHLjXmQT7yXLL8V/Y5/K7NaVfJ2Y3FjzfjB7x+sX+RrsrulHgtUbY/wDcuf0Z09rnhNr+PCcsZYup0rqlF7Tkvk/6M1VxJ4dab7WUM/Rr9OuT6uEXX1+vQo8IeNmbp0oY+LqWdgQb2UJpW17/ACaf6HTfhXxPlcY6Fm/vfHx5WUSVbcYdJprfdp7pPp5FDqcdW0HHeXOcbqotJtbxkt3sm0+RDp0miy3gx5Tpm03t1T2OKONeCatC0z94Y+dO2CsUHCcFv1+KMKNx+Me1fC8of/y4R/BS/sacOsxbHbUpM3aPfbfjcVr3e7QABILQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAE3wHNQ4w0xvzvUfx6f1IQkOG7lRxBp9z7RyIf+5GJLdM1Xx4qpLzTO4vAH39D1qC7uyP5wZyT4xwcdTwm/8E1+DR1n+zzNOjWavNSqlt81Nf0OYPHvEWPqkUoverKuq328ubsct2Ultm6lX4/4b/f2kHDa9jw3/rRq8AHVFmVYNxpfTpJ7b/Ly/NHlNpP4o9WLlpq/zRb/ADa/oKlzy5d0uj23fw/UA+bVNrfnivNrrt+g5als1KUvXpsfIxbbS/ErKFcalOSezfR+u3+0AeI87TjBcsX/AL6/geo47ffc+Sv2e0IJLbz7l1p99l+QoT5O3lFLf8OgBSWLuux9+y/Amo0LbsHQv8IBBSxmvJnjknB7oldS2x6HJJczeyIn7TY9+ZRl2Xbb9AD4/Zv70XF+bT6fh/qHGpdVOUuvbl26FSLha0o+7P0fb8SnKEkn07dGviAfOZJNVrlT7tvdnqKUbYq3mintzbLrt/8AB8p5PaL2ibivJPuU+ql27AHwFXLioZV0F2jOSX4lIArYUXPMpgu8rIr8zun9nGDWhatPyd8F+EX/AHOHdBq9vrWHU9/euiunzO5/ARrG4F1TKfRK+cnv6KCZzvbN7dnr1/VKC+/cxjte3V/JSf3HNPjVNfuSKb+/l7r82ahNoeNdv/A6dX/itnP8Ev7mry3wY8OPFFVoq2xE/Nv8QACWWwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPdE/Z3QsX8klL8GeAAdtfs85y/feVj79MnFViXxi9/0kzTX7S2BKjU9YTjs6dQc1/wBMn0/VGY/s56jL97cN3ymn7Wp0ze/R7wcUvo0vqir+1bpKs1bPcILfIw4X9t/ejuvx2icpoS7jtHkUf9Spv6xf+xT4b4cCKf8Al2NfRnKgAOrLgrX/APKo/wDxv/3SPlX3l07NP4M+zalVUkn7sXH67t/oytiUSa5uVteb26AFKx8sFXBPml3+Xkv9/A91YeRc0vdWy2XNIvZ4SsnGc37ijs1vtyh3VYTU6MdST/mk9mwCjTpOTKxxsg1H/EupVjg26dl1X2qUqE/enFdi+o1RXOEa6pT5k1JQi3KL2JbSKM2VKrzKK1Dl2W8t29vVMA84qqvpjbS1OEuzRVeP8CRrxowioxiopdEkj06UeQYfrSjl2QxcV+0tUvf2XRblnfo19cWop2T236bbGZ5ONOFc541VcrWtlzPbfb1IGd2Xh1XWZdPLbOa22TcEl57rsekCCt07JqgpSUV8Obqv6FH36rE7O0vvdd919CUydTrybHVHHjOv1k9tzxPT6bEpUxcevvKT22/EAsnH2F/NOtTUW1KLfRlqyXyqJSbaju33SRF2QcJtNbAFTP8A/rsj/wDLL9SgVcuSnlWzj2lOTX4lIAneAqfbcW4Edm1Gbk/htFv9djtTg5PSPAnMy5e7LIhbNb/5nyL9Ecg+E2MrNcvyGv8Ak09Pm3/ozsPjeP7r8FtO0+S5LLYUQcez36Tf5o5rtnNvAxcb/qWp/SK5kTj4J32/0Vv7WcleNV6lqeBjJ/8ALqlJ/Nv/AENfGVeKeRG/jHIjFt+yhCt9fPbf+pip0FEeGuK+R402vu8StfL8eYABtJwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABuvwJ1ezH0mm2DftNPzOaPy3Utv1/E33+0Pp1eoaHpeu0rmradMn6xmt4/h1/E5W8F872OuZOBKXTIq5or/NH/Rv8DrucP/FPghOuPW/Ep7f5qXv+cV+Zx2p2/wB3a3h53RcXDL0lyKuitu3Kxv6lxr1RwhqeLPC1C/EmmpVWOPUtjK/E/CeNxG8hQ2ryIKSe/dro/wChih2+RV3VsoeTJ9NneVxn5ouMOl3pxrhOdnMuWMVvuuu/T6IyHSKNRxZp03Rx5ealfCH0abX5ox7D35motpsmMaqTSXO1v6Jf1NJtJLX/AGs6YyyIYjtk10xvZtS+fs+m7+hFQw78rIdNXK5N7WWP+WPovRf1JB40/YylG22c0t4rp3/BEno2H7CrefK5y2cuWOyRjfYHvT8DF0/GbjFRUVvKb6P6lpLWXnXyw9LqnOyK35+ZJP8A0L7V9r9OzMWrraq/udFvuuhgODk34WXC6mbrnF9d/wA0wgZxp+qex5qNXyMWq+L26T/VdkXeZqun0VvbMx3Y1vGLntu/L9SK4gow83hr96umCyGk+eHz89v6ltpulYEuKPss6ear2Cmot9N9upkFzDUNUx6nnZmOrsZ9U6prl2/UkMPLw9WxXOraS/mhLuvmYtxXqVt2U8KtxrxqXtGuD6f2LrgePsVl5l0vZ0Rgk5Ps3uANZ0aOLN30Rj7B/wDMg/Jb916HrQqk82lPknDZ8vtHspdF0k90kl08zJroQup323jOPn6GN14068+/HlKUYRipVuOy3T6AEjqUtTdLpjdg0VJfcxr6YJ/Ple7+rZi+XiZGPNZFlDlBPm3aUov4ejJS+mUW/wCLN/8AUk/6EXmxajPmfu7f/BhAiwfX0fR7iEZTnGEVvKT2S9WZBuT9nnQft+fh1zj/APX5kYP/AKIvr/U6C8f89LJ03S4PlrpqldNfVJfgk/xMP/Ze4ejXquPO1b/u3E52/wD7k+n9ZfgR37RHEEvtuvZqlsqIfZafn939W2cnr/8AxPaHHxF0phu/lKf+2xUZUm8CbXW6aivRHM+v5TzdbzctyUva3SkmvNb9CxAOsXItoxUUkvAAAGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACS4Y1D918QYWe3tGq1OX/AEvpL8mztjwI1Sq6OfoVslOu+Ht6/Rrbll+TX5nCp0n4BcUOuvR9Scvfx5rGyd2usfutv6Pc5ntVgPLwJKPxLmvVc0V+RP2bKqyfBPhfozFv2guGbNMvzMWK3en5LafrVLs/wcfzNKnav7S/DVORCnVoxXss6t4t+3+JJuMvqt19DjLUsSzBz78O1NTqm4vdbb+jL7TtQWq6dRnLrKKUv9UeTN9Vfs9tmP5Pdej5o+6dJK9prfmjt+a/sTuM48qe/R9jHsexV2RfKuj6snNNlB4tct1GKit35ehIJJJKUJ18soe7un7z23JHTMi666UZVKMEujSf6tFthxgtnGK6935ktQ+h5BA6/kUytVeUrcTJgv4d8esGv7GJ5qkrt5Xxv3688WbG1HCuza/Zxsq5Gvu2Vp9fUx27hDKnbzPKxK+Z7JJbfkZQLbgjNktQWmXRVmNkb7wkt0mlvv8AkZHxndXpenc+JVCrIu2rVkY9VFHjhvhzG03M+1W5ULrodIpfyvbuS2vYGNquA8e26MH0anv2ZkGqOspdXu2+7ZP6ZZi0+zeblzy+T/l41SbW/wAfyLqfBtr5ZU6hjShP7jbfUldL0LLwOVxuxISXRzjTvL8WAXqsyJYUrZ0qE9t4wXV/UjHe5v2llcVYly7btP8ABpE7Z0Xfcj8rlcdmt9zyCIvkpb9HH5rYhdXaVbT7t+vYm8jkhJwXKum+3wIHU8ipudari5c/X5JGUCNJrgnA/ePEmLS1vCuXtZ/KPUhntv0WyNq+BnD08/KqnGG92dkRxq+nVR5lu/8AfoSMaMXPin8Meb9FzZHyrHCp7dXyXqzp7wpx6uG/DHO4inHe++M7k35qO6gvq939TmLxz1ec6MfAlNytyLZZFz9e/wDVtnUXjBk06Pwpp3DmC1XCSScF/wCnBbLf5vb8GcUeIuqfvXivKthJOql+xr2fTaPTf6vc4Ls3KWpZeRqli/iSbXouSI99aeXXjLpTHn/qZjoAO2LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGfeC+r/ZNct0uyajVmR3hu//ADI9vxW/4GAlbBybcLNpy6JcttM1OD+Ke54sgrIOL8TRk0q+qVb8TvnToLjbwmv06TjbnY1bhDm7qyC3g936rZb/ABZxx4taRPE1SGeq5RVv8O7p2mvX4/2OkfATiqizPxL4P/htVqVbW/3LN+n57x+pAftI8GRjq2XCpNU6knk0ya6RsT95fj+v1OW7J2PEzsjR58lPeyHr4xRFVzsx68mXxQ9yf5M5VJLCvhjyqplJy3e8t+0W+yLCcJ1XSrktpwk4tPyaPUYVpqVs316tR6s6wsTNMeyCjzOSUfXclcaW6+ZiehZULpcsm+eHSHM9+hkePYYYJWpkBxZOf7102tSlFSsSfK+vV9v9+iJmqaaTLLWMWWRmYF8U2qrveS8lt3/H9QgUtS4Yln6jdkyzZVQm04xiuvx3+JQlwWtt1qd3/b/qZLGz4n12dO43BjGs4zwcvRYwta5JxrcU+/Xff4mSWPoyL1rFnlajp9sY7xpscpt+S2L2ct9wDxa9k2RuVOKezkk32W/cu77PIitQsrVUpWtKKW7bfb8PiYBF63lRo5N1vNvdbem/Ux/IX8RzUuZT97crZd8cq1znKSa6R6b7r4/Et5pxW26a37o9Aq4GNbm5tOLTFynbNRSR2J+zbwvGnLeqOuMcTTqXTVuu9jXV/Rbv16nN/hLok8vUJalKDl7OXs6Y7dZTfmv9+Z2Pn018CeF0NPpknmZMXCUm9m5zXvtL4Lovkii7W50sPS1jVfxcl8K+Uf5n+RHg4yvdk/gqW79fBGovHvi2Ds1bVqrW4xX2bE39eqTX13Zy2222292+7NgeNGt/a9Yr0eme9OJ71mz6Ox/2X6s18StIwo4eLCqK6I0YEJOMrrPim93+X3AAFmTwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADdPgVHUauH7r5zccb7RzY/fdSXdr4b7fU6Y1fFXH/hinSo2anjJNbrr7WKW638uZfqvQ0zwnp0NO4a0/DgtlXRHfd9W2t32+O5sLww139za2sfItUMLL2jY5doy8n8OvR/M4DX3b3kc7G5WVS4l80uq+pz+BnwebZVYvcs5P8AJnKnihok8HVnqFdfLTe9prb7tiXXf5mGnWv7RXAtcM6++NCWn6jvKEo/+Xcu/wAt31XzZyhm412Hl24t8eW2qTjJfE+gV5dOo41efR8Fi39H4r6Mtsfircsez4ocvVeDPOPdOi6Ntb6p/iZXpGowyqk/uzX3o7/PYxAqY91lFqsre0kYJRsSm3t1LqFq277EBg5kb6Y2RfddfL/f++pdTy40wU5dVul3S7/N+Xc8gmVP4n32hHq9bdz6716gF5KxLuyhbb0fXYs7MyKvVO/vOLl8F12/qUrbu/UA95V8YxcpSUUviYlrWovKsddb/hRfdP7xV17Pd1nsK5e6vvfMiD0AVsLGtzMqvGojzWWS5YoomxvB3hy/NzYZqo9pbdNU4kfPmb2b/RfibqKu8ns3surfkvFmnIu7mDl9nqb0/Zu4KrWbRlTiniaUk22ltZc03+Xf8OxL+Kmty1vXrY4c+anGg6qd37rku8vhu+m/wRmWd7HgLw8o0eiyP7xvg05Q7ube8579Hsk9k/karcN3u+584nm/31q09Q/yoe5WvDZeP1KjV7fZMeOIn7z96fr5HLmt15lWr5deoc32uN0vbc3fm36lmZ1426esPjH28IxUMqiNnT/Et4vf8EYKd7VNWQUl4lvj2K2qM14oAA2G4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG8f2TvDCvjHiSziPWcf2mi6VNctcl7uRftvGPxUejf0XmaOP0S8CeHMfhbwp0HTqq1GyeLHIyHt1lbYuaTf4pfJI43txrU9L07al7Tm9k/JeL/L6k7T8dX2+90RqrU8aWPqWTROLTrunFr4ptFv7P4GZeJ+mSw+J7chQ2qykrItdm+zXz3W/wBTFeT5EDT8uOTiwsXij55n40sfJnW/BmydHeJx3wRbompSi82iOyl2aa35Jr9H9fU5J8Y+E8jAyr8mWO68vFm68uPwXZ+j+nkb/wCHNUyNF1WrOofRPayPlOL7p/77kz43cL4eu6DDirTaYWxde2UlH/mVPtJr1XZ+e3yJPZvPjpOdLTr3tRe94vwhP9GdHTkPMx1fHnZVya8ZR/VHC4J3jPQ56LqsoRW+Na3OqXot+30II7uyuVcnCXVE+ucbIqUejJjQ7eTHkv8AO/0Re59rlh2NN7pcy89mt/oQuLb7OlLf+Z/oi6+0y22iufpu0vQ8HslKNSr+z0ylPrNennt1/sVP3hTz8vtFu3t36fIiFdRWoxsXs9uqTT6fgfXk4vTacZPy91/1Q2Bd0ZHtdSyJv3fZpQ2f13/QrX37RfUjbL3XOW0GuZ7tt99/7/0KduU3ut+/xALHIbeRY293zvr9Sme72ndNrs5P9T5CMpzjCEXKUnsku7YBI8NaVZrGr04cOkW+ayX+GK7nY/7P3CWHg4UuJcymFeLixcMNNdI7L3p/qk/mam8C/D+3NzsbT+Vq27a3MuS/5da23S/T5m/vEfVKdOwKOGdJSoqhWldGC2Sht0j9e7/1Oc7X6jLHpjpGO9rrVvN/0w8vVkOFsN5ZlnwQ+Ff1S/2MP401mzXtctyt5ewh7lEX5QX9W+v1IX2fwLjk+R9hVKU1GK3k2kkvNlPj1Qxqo1w5RijkL7J5NrslzbZda74X4/H/AIT5vs6Yx1nHvndptuyTclFJ1t/4ZbbfB7PyOO8im3HvsovrlXbXJwnCS2cZJ7NP47n6YcIac9K4dw8KaSsjDea9JN7tfRvb6HFH7WvDVXD3i/mX40FDH1WqOakuynLdT/8A2Tf/APYgdje0UsvOvw5vePOUfo9mvR9ftPozwPZ8Kp7c0kmaiAB9KIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABf8P6fZqmrUYkN9pS3nLb7sV3Z+mmC6ng47o2VTri4bdttuh+f/hbhRhg5GdKPvWT5Iv4L9Op2r4PcQVa9wViPf/iMOKxr4t7veKST+TWz/E4D+1HR7XpePmpbpN7/AC322/Al6LnReXOj5Ik+OtFWs6JOuuO+RS3ZTt3bS6r6r89jTk6JQnKE1KMotpxa2aa7po6B8zAPEPhtqc9Xwq1yvrfBLqnv95f1/E+d9ldaVD9lteyfRmrtPpDuXtNS5rqvM137MzLw61yOJdLSM+aliZHSHO1ywk+6e/k/1MX9n8D6obPddGdznY8Myl1S+j8U/BnFYWVPDuVsPs+Ri3j54cV4dtsaq29Oy5OeNZt0on1fJv8ADy9UcwalhZGn5tmJlVuFkHs0/NeTXwP0D0e3B4w4dt4e1qMZ2xr9ybXVpLZTT9Vv9fxOY/Gjw8zMPULcayEFn463rnHtfX5dfl+e51/ZjWpatQ8PJ/5mpf8A3ivFfNeJ0cnClq6v+FP/AMZeXoaSrkkpKS3TX4P1PUW1Jcr69NtinOMoScZJxkns0+6YSbey7l2TCrJvmSnBbrdbNbfjseU4pbezW/fc9eyyNuXaXu9dnL4b9DzCNr2lFtdej5tuoB6ftORSkmovoumyZ8bVe/Xmn5NPojzbGyMv4m+767777/U8AA2L4U8JZGdm0Z1mNK222Sjh1JdZSfZ7foY9wRw5ZreZ7a73cOmS53/jf+FHZHg9wbi8PaR/4n1imuuXslLFqcP+TDye3+J9NvNJ/Ej6lqlGi4bzb+b6Qj/VL9F4kaalk2dxW9l/M/Jfqyc0LT8Pw74M5W42arkpSs69ZTa22X+WP++5gGRK3IvnfdOU7JycpSb3bb7k1xHql+s6lPKt3UFvGqHlCO/RfP1Iz2fwPnGFC5znl5Ut7bHu3+X0KTVMyN8lVTyrhyXz+Za+zMr8ONAefqsc/IrbxcaXMm+0prZpL127v6EboWkZGr58MXHjtv1nNrpBebZuDSsDH03Arw8WtRrgvTq35t/FlN2l1tYtLorfvy+5Fj2c0d5Nqvmvcj97Lvp1OTf25sB3a/omdT1dGFKNqS6qLm9mzrFtKLcmkkurfZHKnjNrFHFvFWfsozwoQeLTt1Uor+b6vdr6GP7KtItz9XlbFe7CL3fzfJL6nVdoc2ONjpeLa5fI5hBWzKXj5d2O237Obhvttvs9iifaehUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG0/DiSfC9Sj1cbJ7/AA6//BsXw/4qy+Etfrz8dOyifuZFLbSnBvr9V3T/ALmofC3PgnkabN7Sl/Er69/Jo2BCB2FOLj6ppns98U4NcLRy2XZZi5bsjye+6Ov+HtZwNf0mnU9NuVtFq3Xk4vzTXk0Scaedbbbp9GmujOU+A+KdS4T1aOXhSc6JNLIx29o2xT7Pvs/Rrqjp/gPijSOLNLjlafbGNyS9tjSa56n6Nea9H2Z+aO1v9m+XomQ7Kd5UN8n4r5P08/E7rSu0FWdDglyn4rzMI464Qu09z1LToOzFb3srim3W33a+H6GE850oqYtOLSa22aa7mqfErgaWErNY0aqTx9976Irf2frJL09V5fLtv0nMlwqq5810ZQa3o6i3fQuXijBcXLtxcmu+ixwsg0009jMdd0zT/EfhhbONGqYqbre/3ZNdn5uL2+n0Nf8AtS+0TV8nSs+vLxptNNKUd+k15pllk410LIZeJLhthzT/AC9GVGm6hGhuq5b1y5Nfmc8eKfBWTi5uTlVY/scrHk1lUbdZNea/31NZLud+cd8N4HH2gLWtI5FqlNezgmt57Ld1y+K8n/RnIHiPwfbgX3Z+HjyrjCW2RRs1Ktru9v1PomkatTruM8ipcNseVkPJ+a+TLpb4s1VN7xfwy815epiVtqjY7VGMoxjFbt+fIltt9SnKPta00orm+5Lfr8mWQJe5LKuQuWSjy8uy277tkhwzomTrmoLHp9yuPWyxrpFf3KWg6TlazqEcTFg35znt0hH1Z034GeGNWc4OymVelY7TyLeXaWTPbsn6erFt2Ph488zLlw1w6+b+S+bI9tk3NU0reb+75smvAvw6xrqKtTzaFXpWJ/ya309tOO3V9O2/f1fwMw414j/euT9mxnth1NqLTa536tenoV+O+JKFVHQ9IlGGLSlCyVb2TSWygvgtvqYV7U+Z3ZGRrmX7flLhiuUIeEY+fqysz8uGNW8Sh7+MpebLvnL/AELTMzWc+OJhVuUn1lJ/dgvVvyRT4W0XP4h1OGFhVy23TstabjWvVv8AReZvbhvh7C0HT44eJDr0dlrXvWP1b/ReRp1DKWPHaPxPp8jVpOmSzJcU+UF95E6BoFGiYCx6ffm+tljWzm/6L0RetNPr+ZK5fsqKZ3X2RrrgnKc5NJJLu232RoTxZ8UVlxu0Xhm2UaW+S7Ni9nNbNOMFt0T9e/p6nJ6Z2O1HtDm8NO/N+9J9Ev34HdX6ljaZQk+W3RHrxt8Q6q6L+GdFt5rZ+5l5EX0in3hFp9/Jvy7fLSBWnDq33I/WMuGn6dfmWtKNcG+vm/JfjsfqTs32cw+zOAsen1lLze3U+dZ2oW6lkcUvRI1FxI4y17NcXvF3S2/Ejz3dZK26dstuacnJ7erPBzU5cUm/M6mK4UkAAeT0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXGnZd+Bm1ZePLltqlvF/wBDc/DWq4utadDKx5LmXSyD7xl/Y0gSGgavmaLnxy8Oa37ThLrGa9GWem6i8Oez5xfX9Sv1DBWVDlykuhveESS0PUtQ0bUK8/TMu3FyK3upwbW69GvNP0fQxfhPibTtepSrmqcpfeok+v09UZLCs7NOnMqfSUWtv9mcbZG3Gs2lumjpbwu8TdO4orrwNTdWDq63XI3tXbt5wbff4Pr6bmxXBNbSSaa2a9TimClCSlFyjJPdNPZp+pu3wo8VpynTonFFsdmlCnNk9ttl0Vjfr6/j6nyLtT2CePxZWnrePVx8vQ63Se0St2pyevTfzK3ixwI8J2a5otMnjyblk0RW/s2+rkkl29V5fLtq/n+J1mnC2pNOM4TW6a6pp/qjRXi5wM9EuesaTVN6fa/4tcU37B+u/wDhb7enb0OKwMvd91Z1PGtaTwf49PTxRi/DOv5WhahHIok5VN7W1NtKa/uvJmQeIvCGBxppL4i4e5Z5yhtZUkkrkt901tvz+nr29DX/ADE1wlxHl6BqCvqbsom0rqm+klv3Xo/Rm+yjJw8mOoYD4bY+HhJeTIOnajCMPZsnnW/ti/NHNXiDwddp2Rbm4WPONSb9tTy7Op+fTbt+himi6VmavmxxcOvml3lJ9or1bO5ePODtO430x8R8Oyis5w/i1dP42y+7Jb9JL18/zNd+FnhZbqGoXxniT03Aruk8mcobSnPd7wjv5+T9Dt8PtFpObhyzrLO64P4kH1T8orxT8C64cqpqmMePf4ZeDXm/QsPBPwuWfOFcK51adU+bKymtpWv/AAxe3f8ARG3uM+IsTS8CPDfD/LTXTH2dkq91yJdOVNd2/NlLjHibC0fTlwzw3GFVdUPZ2WQaaitmmk15+r+fma753u23u35s4rMysjtFkRyL1wUQ/hw//T+bIObmwwYSoplxWS+KX5IuXZu+5LcLaJn8RarXgYNbe7Tssa92uO/Vt/08yO0DS87W9Uq0/T6ZWXWPboukV5tvySOk+C+GsLhjSI4WKlK2STvua2dkvX4L0XkM3Jjjx4V8XgQdJ02WbZxS+FdX5lfhbQMDh3SoYODWuiTssaXNZLbq2/6eR64j1rS9A02eoatlQxqI9t31m/RLu38ERvH/ABlpfCGnPIy5K7Kmv4GLGSU5vtv8EvNnNHGPEurcV6o87VbuZpbV1R6QrXol+r7sn9muyGRrU++u3jXvzfn6HQ6jrFOnQ7qrnJL7CV8UPEbU+Lb5YmK7MLSYNqNMZNStXTZ2bPZvp0XZfHua+lAvpVlpnW4+JjyyMm2FVUE3KUnskl8T7ngafi6bQqqIqMV++bOFuyrcqzjm22/3yLa2KSbbSS7mqvETiGOo5S0/DsUsWmW8pJ9Jy/si44242nqCswNL5qsV+7O3tKxfD0RhBQatqsbl3NPw+LOk0rTZVf4tvxeCAAOfL0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9022U2xtpslXZB7xlF7NP5mx+DfEedbrwtfXPDssqK95enMvP5mtQScbLtxpcVb2/BkbJxKsmPDYtzp3Duoy8aGTi2wuqmt4Tg90yq4fA544V4o1Xh3J9phXc1Uvv0z6wl/Z/FG7uEuK9K4kxt8Wz2eTFfxMexpSj8vVfE6/A1arL9yXKXl+hx+oaTbie/H3o/vqbu8IvEq3SrK9E4gyJT09pRovnu3RsklF7Ldx/T5G9cinHz8SdF0IX498HGUX1U4tdV8mjjea2NqeCviGtMshw5rdz+xzkli3S6+yk392Tb6Re/T0fw7cF2z7HKxSzsKO0lzlFfii40PXNtsbIe6fR/kQnifwjdwprO1SlPT8luWNPbt6wb9Vv8AVGHuaS3b2R1fxZouJxFoORpeWt67Y7xnHbeEl1TT+DOGvFHX6NEz83RpSjkX4fM5xhL+HKSnyrdrum+qXot+u5yGhcWoN1y5OPV/vxPOp6LOvIXc/DL7jPuHfEHH4WzJZMNRqWO5bXQm9oWbeW/XqvgTvEnjtoGqYiwdBzljSsS9rNtc+/mo7b/ickZnE+r5eYrp3R5duVUqO9e3pyvuZ1j8G6Nk4dGRfjyhbOClJVT5Y77ehfLsPp2o5HexjvKPny39V0JsbbNPxe5nY0peXPb0NpYmbjZlftce+Nq367Prv6NeRd41VuTfXj49crLbJKMIRW7bb2SSNQ6Vh8RYmtcmg1O7TceMX7ayT5U35OX83Xuv6nUP7MeHiajk5moajVD974KjyqubdajPdbpNJ7rbbd+vkQdUxo4MZuD34fAoo4MZ5UKlNPi+3b/0bM8LuDKOFtKVl6jZqWTFO+e33F0fIuvZPu/N/QqeJXG+Fwhpr6xv1K5P7PRv/wDtLbsl+fZFXxG4xwOENGeTa425tqccahNbye3drfdRXm/p5nMWr6lm6zqd+pahc7ci+TlOT7fBJeSXZI8dk+y1ms3e2Ze6rT+3/Y6LVNSr0yr2bH+Lb7D3reqahrmp26jqeRLIyLXu5SfRLySXkl5JFlydOwvtpxsed+RbCqqCblOctkkvian458Sbcl2YHD7dNH3Z5LXvT/6V5L49z7LflY+n1KK5Lbkkcfi4eRn2Nr6tmW8Y8ZaVw/XKpSWVm9o0Qa6f9T8v1NPcScRanr2R7TNvfs0/cpj0hH6efzImcpTk5zk5Sb3bb3bPhyWbqd2W9pPaPkv3zOwwtNpxFy5vzf5eQABXFiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvhZeThZUMrEvnRdW94zg9migAntzQa35M3b4f8dUa7GGn6jyUail0a6Ru+K38/h+BmFhzJXOdc42VylCcXvGUXs0/VG3/DjjL970x0zUrF9vgvcm1srl/wD69fU6vStW7xqi/r4M5TVdI7ve+jp4o6X4R8U7cfw81TCzLoS1XAxX9jlPp7WC2X1lHv8AHb5nK+k6DLXsLUNS1mVjv1O93KW+0kv5W/x7Gw53VU0ZN9/OqoUWOcoxb5d47Jvbts2uph/CGZrOXp1eFPSszJ1FS9lCPJyq3yi93ts3vt57+hCWmabpmZZZLlGe7fkvD9dj3DOybsRc+a2W+/7+Rr3U1DQ9Vlp+m0e0y6p7e3nHnk2+3LHbZdzb3h1wxnZHC92pcYZ2Q8aqcK3i1QXtvf3ac5N9vd7efmZH4Z+GUa+J8rXNeoos1ir2V9WHJKdLUny7cy7ddlvt0b7bbmTeKPE1OhUfu/F2nrMtvZwa2mqkm2rW1yySk+jS2SS27nz7P163Iy/YtM3bl4ry/wDXiT8mfHQm/v6t/Ly2f72HEGocL8KaHPC1R4lUnjSxLbKIqEmtlOqfK+jXWPpLeL7pkX4F+Ien6Hxd9qshkfu/KxrISt6KM9lzx2W++7cdluvM5y40zeJte4lvjq9luTlc2+yfuJbd+vw82bA4YshVj6LiKyvmhS/abTT96Mdtl69W+3ki30TsxCUZ15Mm3Lr67pMiZOPGh15Eeco9NvT7zZnGHEedxRrt2p5029240w8q4JvaK+W/V+bMf1jVsHRtOnm59yrqgui36yfol5/73LbVdTxNI063PzbFCqtfWT8opepo/i3iLN4i1B5GRJwpi/4VKfSC/ud/l5dOl0RooS3S5LwSK7DwLNQtdlre2/N+fyRecbcY6hxJkODcsfBi/wCHjxfR/GXqzGQDkLLZ2yc5vds7GqqFUVCC2SAANZsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUx7rce+F9Fkq7a5KUZRezTKYAN+aBxXka/wAK49CshXTGPLfTVHl57Nlu5/4n6b9F5IvuHdcho+o0WZs4uzGlze8mlbX8/Xbf9TS3Ams36XrNNXtUsbImoWxk/d69FL5o6eytH0nS9Bpp1H923Y9+JPIWV0ldO+S2rVbXVRi+/k/e367JWOp3UZ+FGuyLc+j2/fj+Jy2XpX+N12j1Xy/f4GCcV+L+nUaetD4OxcvJfJOuV1sI+5Ge28U1tult3fmvIh8fN061zms6u26X327U5br4b/p0L/iDw4eoVq3GyLYU5speznFKqc4xTkpWpJppqMmvPZb+hD4Xg68S/HyNUzfZ490oqibuUI2Sl1j127evYgaOsPRpPuEm35vn+pMsxa7oLfdbGCa/k52v8Q3YuI7VRW/Ztddkl3ctvj5Gf8K6RDB0eFN0VLmivdkuy236r16t/wDwbKw/DrA0XGu5Z0+0lGMnZyQ5IymtvaNbuTipe421/M2uxrXxizcnh2lYFdlUcq73JuvePI0lzNLbp1fwLDS9Vx53WXP3uT5+HoesumyyMKILZGv/ABA1qzP1N4NWTZZiYr5Yxk+nN2b+P1+JjB9bbbbe7Z8IN1srZucurLeqqNUFCPRAAGs2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH1Np7p7NHRvg3rmRl5Wg4lzhk4WbbVTk4ty565c0lGT2f3Zf5l1+Jzib5/ZqxrMvWeHK/vbZ3tPkoScv6EivJ9nxsiW+20JP0aW6ZCzKu8df+pG+fEC7ReGtcxqMiOq2wscsmHJkRfst4Sr5YppNLZ7pJ9GjGNQ4l4ZyoVVX4GdqFFTrlVVkqMXGcE0pOak22+z3XVJLyHjpmq7jiyrmShi48INvy6OT/VGrOF9fo16nJsoio+wvlXtv3X8svqjhNHdt+n13W85bb7+vToUGqahk1Zdyp/hxlt6eBu/xXqr4V4NwMrRZ21ZebY67MuclK72c07HBNJKK5nvukn8TkDxN1CzO4mnGycpumCi3J7tyfVtvz79zrvxitWpeEfD+o19UrauZrybrkn+a2OL+KrHbxFnzl39tJfh0/odB2Wy7r9CTue8uOSb9H0OinXD2zij04U19SMABZkoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHTH7I2JXi3fvjM2hiYOHfk22vtHql+jZzRCLnOMV3b2RvXhzizE0Hw5s06q1RryOW3Kkl1WNT7tcP+q27nlt5wrW/dEPUYytw7KI9bFw/R9fu3Nc5KMozf8ALz+q6feePHrjJ5GXm20vlydSnLZb9YV9v0WyNW8A64tE12Flr/4W9ezu+C8pfR/1I3XtUyNY1S7PyX7037sfKMfJL5FgZxcSvHoVMVyS2IdODFUShbzc93L1f6Haul52Nr3grqujKSnlabX9qrinu5QUnLmXy6/icgcX1qriXOgt9va79Vt36mwvCHj23SrKY5Knf9kjKF9KfXKw5La2v4yUfeXxijDPESFa1+2deRDIak65Ww7WpPeFi+E4OMvqRtKxfYu+oXwylxr1a2f4J/U248ZRjCM+sVw+qXR/YY0AC0JYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUjTdJJxqsafpFn37Pfs37CzZdX7j6GdmNykD3Cuyf3ISl8luevs+R/6Fv8A2MxsNykD7KMoycZRcWu6a2aPVNNt0uWqqdj9IxbAPAKt+NkUbe2otq3/AMcGv1KQALi3LvsxIYrm/ZRfNt6vbZN/JdF6FCEZTkowi5SfZJbtnq6q2mfJdVOuX+GcWn+YMHgA9wqtmt4VzkvVRbBk+411uNfC+iyVdtb5oyi9mmfcm6V90rZJJvyXZfBei+AWNkN7LHt/7GU2mm01s13Q2Mcj4C4rwc2yPNDDyJR9VW2ihOMoS5ZxcX6NbGWmhuj4Aeq67LJctcJTl6RW7MGTyCvbh5dMea3Fvrj6yraRQMtNdQnuAVI0XyipRpsafVNRfU+/Z8j/ANC3/sY2ZjcpA9zptgt51TivVxaPBgyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZ4Lw6c7iPGovipQ3cnFrpLZb7EMZH4b7f8Ai/E39J/+1kjFipXwi+ja/E05MnGmTXkzJuKeJrNC1X7BVgU2RVcZJttd/gjHtV4xzdQxJ4kManHjauWco7t7P0M24pzuCcfVnXrmn235fs4tyjBtcvl5o1/xXmaFlajR+4cGWLjwXvOXeb3+b6FrqFtsJTStW2+2y67eXQrMBV2KO9T326vp+Jmmu5cOFdEw5YmFVYpSVbT6fyt77rv2Mfu4+zJVtV6fjQl5Sbb2+hnPEuRw9jaTjT4gxZZFEppQUYt7S5X17ryME4t1Lg27TXToOlTryZNb2TTXIvPzJGoyspk+7tUUlyj4/gaMFwtS4622318PxInQNOyOI9ecbZvabdl9m3Zf69jKuJtcw+G1HStGxqVkRS55uO6h8/Vlt4QRg8/Ok/vezil8t2Y/xZOL4yzpZKlKtZTU0n1cU/L6EGDePhq2HxSe2/kkTZf4+W65fDFb7ebLp8Y6hdjW4+fj4uXCcXFc0OXbfz6GNGyMXQOAtW5aNK1DJ+0zjzRhKT5l9Gtuhg+u6ZbpesXae27HCW0Gl95PsRsuq/hVlkuJdN99/ob8a2lycIR4X12a2Mq8K9JjbblaxkRXsseLhBv123b+i/UvPEHDx9V4axeIcJbqKXN068r6dfkyat0jPwPDtaTpWJK/Mvjy28rS25usn1a+R54G0jVKOGs/Q9bwJUVz3dUptNNSXVdH69S4hjSVSxOH4lvvt/N1XP7innlRdjyuLo9tt/5fHl95qjAqjfnUUS+7ZbGD+TexsrinVY8L0YdOLp9M42xlt/Kklt6fMwDGxbMLianEtW06cuMH9Jo2vxdl8LYscRcRYc8hy5vZcsW+VdN/NfAiadBqi1qSjJbc34cybn2LvqlwuSe/JeJguVx5nWUShTh0Uza2U92+X5Ehwfo+HiaVPiHWFGfMvaR5478q377ebfqRPGWocKZGNXTw9pk6J8+87Zrbp6Jbv/aMm42/h8AVxpXLD+Cmovstux6p4pznZbLj4FuvLc82tKEIVxcON7Pz2MdzeO9Unkt4ddFFCfuwcOZteW7/ALE7gvTONNJtVuPCjOqW0nHuvRr4GtTMvCZzWu5KX3HjPm/7lsacLLsuvVdz4oy5NP8ALyN+Xjwqpc61s49GY9h6Rk5GurSXHltVjhN7fdS7sznWc7T+DsGrDwMauzMnHfeS6r/NJ+fw+R4w4VR8UL+Xo3S3JfHZGP8AidKb4stUu0aoKPy23/Vs9KCxKJ2Q+Li4U/JI8OftN0K5fDw8W3my40zjnOWSoapVTkYs3tNKHK4r1Rccd8PYtWJDWtMhFUT2lZCPbZ/zL0MINoV7z8LY+28sOW30b2MYtksuuyu577LdN+DRnJhHGnCytbbvZpeO5AU8d311xqr0vHUYpJLnZl3F+q2aHpGLnQxoWyvkouMm1tvHm3NQw+8vmbY8ZYQjwlpXK+vtY7/9jNuJmXPGublzSW32mrLoqjk1RUfib3+wwLiTiXM1uuFNlddNMHzckG3u/iyDAKWyyVkuKT3ZbwhGC4YrZAAHg9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyPw6sVfFFLbSbhJL4vYxwrYSyHl1rE5/b83ucj2lv8AA202d3ZGe2+zTNdsOODj5oyTxRlzcTqT88eH9TFSUz6tZ1HIsvy4W3W0xUZye3urul+pZzwcuGOsiVE1U0pc23k+zPWRJ22ysS6ts80xVdcYb9FsbJujRxfwfTVVbGu+txe8v5ZxWzT+e5iFnBmvwlsseuXxjbHYj8KvWMG+ueKrqLLF7vK9uZbb/ht16l/+/eKVkyo+1Xu3lbcfZxb2S79vTzJ1mRTkJO6L4ktuXj9pErotpbVUlw9dn4FbhrMu4W4jlj5yjGM0oXcsk+XfqnuvQleOeHb8/KlrOlJZMLknZGD3e/bdeq22MPtx9QyYSzrYW2qb3lbJ77svdIy+IMP2lWBZkRjB7Tgluk/TZ+fTyNVWRHu3TZFuO+626r9TZZRLvFbBpS22fk/0JzgDRNSxddjnZWPKiqmEvv8ARybW2yK8q6ta8RZWQSnRiJOx903H/X9CAydb4jzKFCeRf7K2TrShBR5mu63S79Sy0bM1TGtsr0yyyE7F76gk90vXf5myOVTCMKoxbinxPfq2eHj2SlKyTW7Wy+RlnFvGmrYut242l5XsaaUoP3IveXm+qLPSeO9d/eeP+8M32uM5pWx9nFdH07pfExWVGRK21SrnKcN5WebXq2fVh5TxftSom6f8aXQ0zz8mVjsUmue+27PccHHUFBxXl0RmfHWHGrifA1SGyhfbBTflzJrr+H6Hvxasdi01+is/oYvnZOt2aXVXlzuliLZQ5kvp17/iUdRyNUvqjRnTtnDFfKlNdYb+T8/L8jddmRlG2MY7cez9PFnirFcXW5Pfh3RYGx+F83F4g4XloWTZyXwrUE332X3Wvl0NfWYuTXNQsosjJw9ps4/y+vyKtOJnwtonTVbGyz3qXF7N/FEXFvlRNvbdPk18jfk0q6O2+zXNMkc7hXW8bJlSsKdyT2jOvZqS8jL+GNPq4T0jI1LVbIQyLI7cqe+y8o/Pf0/oYtDiHieF6wll2yue0VFxi5Fhqb1nOzlDOd918lvFS7bL08vwJNV9GPLvKoty8N+i+zqaLKbro8Fklw+O3j+hXwddtp4oes2LfnsbnH/K/L8DLOM9HXEWNTrGkTjfYobSin9+Pfp8V16Gv4418sn7NGqTu325F3L/AEq3W8G+yGBO+qcdueMe3w79NzXRk+5Kq1Nxk9/mn5my6jeUbK3s19jRc6XwnrGZlRqsxZ49e/v2WLZJf1ZknHuq4uDo1WgYMlJqEYS2292C8n8WY9+/OKM6E668i9qK5Z8kUn8vmRDw82yqeTKmyUU3zzfr57/melfCqqUKE95dW/L5bHnuJ2WKdrW0eiXn8y3h0nFv1NleK2QruG9PUXulbFr5cjNdZGHk0RhK6icFP7ra7lzmZeqTxv3dlWWyroal7Oa6w26d+/maqb+6qsra+Lb7jZdR3ttdifw7/eR4Pcq5xrhZKLUZ78r8nt3PBDJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALzRsivF1OnIubUINt7Ld9mWYMp7PdBrcl8XNxnpuRRaqarLLozjF1OUUuVrp6M9PNxYxVsbpzsWEsdV8nTdx2e79F1IYHvvHtseOBbk5mahiTz1lVuqSVbjyuppt+z22k/Pr0PK1LGrunmR5pXezrhXWvdUNu6T9Fsl8mQoM99Ix3cSVycrC+zzqockvtvtYrl22ht/QuL8/ByLvevsqjVlyui4w39pFvf579Nl8yCB57xnrhRO4Wr0xs5beaNM752tbb+zlunFr8Gvkyw0/IphRk0XNw9ryuM+XdJxe+zXoyxBl2SfUxwJE5j6hp+LkW2VVuSstinGHuxUFHr0fk230+B4hmYVWm2UxnzPknCK5Gpvee669tttt0QwHey6GO7j1JnLzsOUs3IrnOU8qMYqpw2UOqb3fw22XzKuZqWHmRnG6ySbvh7zi3zVpyf5b/mQIM99Id1EmsjUsXI/iuM4WKq2rZ9d017r3+ba2PWDm4Nd2JZdOLtrbUrFW17nI0lL1e+y3IMGO9lvuZ7tbbEhRdj0azXc7K5VRlu3XBpdvJPqXGPm4mPVRjqbsjCNkpTlDpvJJbJenQhwYVjXQOCZIYGRRRq3t5uPstpfchsusWttj7TkY1uFPHtl9mbvVqcItrbbbbb4dyOAU2lsZ4V1Ji7Nxcq12Tuso5Mj2kVy7866dX8en5lvfmVW4WVHZxstyI2Rjt5bPz+pHgOxt7mFBJbE9kahp8pUNvnULlY1GDjvtDbZ+rbS+hQyM3Fy3z2SlVZPH9nY2ubqpJp7+e6REA9SulLfcwqoroX+TZjT03Hpjc/aUufRwfvbvoWABrlLc9pbAAGDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/9k=" alt="FEGAFOOT" style={{ width: "20px", height: "20px", objectFit: "contain" }} /><div style={{ fontSize: "7pt", color: "#4ade80", fontWeight: "bold" }}>FEGAFOOT · SOUS-LIGUES</div></div>
              <div style={{ fontSize: "11pt", fontWeight: "900", lineHeight: 1.2 }}>{player.prenom}</div>
              <div style={{ fontSize: "13pt", fontWeight: "900", lineHeight: 1.2 }}>{player.nom}</div>
              <div style={{ fontSize: "7pt", color: "#aaa", margin: "3px 0" }}>{player.category} · {player.position}</div>
              <div style={{ fontSize: "7pt", margin: "1px 0" }}>🎂 <b>{player.dob}</b> ({age} ans)</div>
              <div style={{ fontSize: "7pt", margin: "1px 0" }}>🌍 {player.nationalite}</div>
              <div style={{ fontSize: "7pt", margin: "1px 0" }}>🏟️ {team?.name}</div>
              <div style={{ fontSize: "6.5pt", color: "#4ade80", fontWeight: "bold", marginTop: "4px" }}>🪪 {player.license}</div>
              <div style={{ fontSize: "6pt", color: "#aaa" }}>Saison 2024/2025</div>
            </div>
          </div>
        </div>

        {/* Verso */}
        <div style={{ width: "85.6mm", height: "54mm", background: "white", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", padding: "12px", boxSizing: "border-box", margin: "0 auto" }}>
          <QRCodeSVG data={qrData} size={80} />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
              <img src={FEGAFOOT_LOGO} alt="FEGAFOOT" style={{ width: "28px", height: "28px", objectFit: "contain" }} />
              <div style={{ fontSize: "9pt", fontWeight: "bold", color: "#1a1f3a" }}>LICENCE OFFICIELLE</div>
            </div>
            <div style={{ fontSize: "7pt", color: "#555", marginTop: "2px" }}>Fédération Gabonaise de Football</div>
            <div style={{ fontSize: "7pt", color: "#555" }}>Sous-Ligues - {player.category}</div>
            <div style={{ fontSize: "7pt", color: "#006B3F", fontWeight: "bold", marginTop: "4px" }}>{player.license}</div>
            <div style={{ fontSize: "6pt", color: "#aaa", marginTop: "2px" }}>Valide: Saison 2024/2025</div>
            <div style={{ fontSize: "6pt", color: "#aaa", marginTop: "8px", borderTop: "1px solid #eee", paddingTop: "4px" }}>Scannez le QR code pour vérifier</div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end mt-4">
        <Btn variant="ghost" onClick={onClose}>Fermer</Btn>
        <Btn variant="yellow" onClick={handlePrint}>🖨️ Imprimer la Licence</Btn>
      </div>
    </div>
  );
}

function Players({ state, dispatch }) {
  const [showForm, setShowForm] = useState(false);
  const [printPlayer, setPrintPlayer] = useState(null);
  const [filterCat, setFilterCat] = useState("Toutes");
  const [filterTeam, setFilterTeam] = useState("Toutes");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    nom: "", prenom: "", dob: "", nationalite: "Gabonaise",
    teamId: "", category: "U17", position: "Attaquant", piedFort: "Droit",
    photo: null
  });

  const filtered = state.players.filter(p => {
    if (filterCat !== "Toutes" && p.category !== filterCat) return false;
    if (filterTeam !== "Toutes" && p.teamId !== filterTeam) return false;
    if (search && !`${p.nom} ${p.prenom}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm({ ...form, photo: ev.target.result });
    reader.readAsDataURL(file);
  };

  const save = () => {
    if (!form.nom || !form.prenom || !form.teamId) return;
    const year = new Date().getFullYear();
    const seq = (state.playerSeq[form.category] || 1);
    const license = generateLicenseNumber(form.category, year, seq);
    dispatch({
      type: "ADD_PLAYER", payload: {
        ...form, id: generateId("P"),
        license, createdAt: new Date().toISOString().split("T")[0],
        status: "Actif", buts: 0, passes: 0, cartonsJ: 0, cartonsR: 0, matchsJoues: 0
      }
    });
    setShowForm(false);
    setForm({ nom: "", prenom: "", dob: "", nationalite: "Gabonaise", teamId: "", category: "U17", position: "Attaquant", piedFort: "Droit", photo: null });
  };

  const teamForPrint = printPlayer ? state.teams.find(t => t.id === printPlayer.teamId) : null;
  const suspensions = computeSuspensions(state.players, state.matches);
  const suspendedIds = suspensions.map(s => s.player.id);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-white">Joueurs & Licences</h2>
        <Btn onClick={() => setShowForm(true)}>+ Nouveau Joueur</Btn>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Rechercher..." className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 text-sm" />
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)} className="bg-[#1a1f3a] border border-white/10 rounded-xl px-3 py-2 text-white text-sm">
          <option value="Toutes">Toutes catégories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={filterTeam} onChange={e => setFilterTeam(e.target.value)} className="bg-[#1a1f3a] border border-white/10 rounded-xl px-3 py-2 text-white text-sm">
          <option value="Toutes">Toutes équipes</option>
          {state.teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <div className="text-gray-400 text-sm flex items-center">{filtered.length} joueur(s)</div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(p => {
          const team = state.teams.find(t => t.id === p.teamId);
          const isSuspended = suspendedIds.includes(p.id);
          return (
            <div key={p.id} className={isSuspended ? "ring-2 ring-red-500/50 rounded-2xl" : ""}>
              {isSuspended && <div className="text-xs text-red-400 font-bold px-2 py-1 bg-red-500/10 rounded-t-2xl text-center">🚫 SUSPENDU</div>}
              <PlayerCard player={p} team={team} onPrint={setPrintPlayer} />
            </div>
          );
        })}
      </div>

      {/* Add Player Modal */}
      <Modal open={showForm} onClose={() => setShowForm(false)} title="Nouveau Joueur" wide>
        <div className="grid md:grid-cols-2 gap-x-4">
          <Input label="Nom" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
          <Input label="Prénom" value={form.prenom} onChange={e => setForm({ ...form, prenom: e.target.value })} />
          <Input label="Date de naissance" type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
          <div className="mb-3">
            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Âge calculé</label>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-emerald-400 font-bold text-sm">
              {form.dob ? `${calculateAge(form.dob)} ans` : "-"}
            </div>
          </div>
          <Select label="Nationalité" value={form.nationalite} onChange={e => setForm({ ...form, nationalite: e.target.value })}>
            {NATIONALITES.map(n => <option key={n}>{n}</option>)}
          </Select>
          <Select label="Équipe" value={form.teamId} onChange={e => setForm({ ...form, teamId: e.target.value })}>
            <option value="">-- Sélectionner --</option>
            {state.teams.map(t => <option key={t.id} value={t.id}>{t.name} ({t.category})</option>)}
          </Select>
          <Select label="Catégorie" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </Select>
          <Select label="Position" value={form.position} onChange={e => setForm({ ...form, position: e.target.value })}>
            {POSITIONS.map(p => <option key={p}>{p}</option>)}
          </Select>
          <Select label="Pied Fort" value={form.piedFort} onChange={e => setForm({ ...form, piedFort: e.target.value })}>
            <option>Droit</option><option>Gauche</option><option>Les deux</option>
          </Select>
          <div className="mb-3">
            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Photo du joueur</label>
            <input type="file" accept="image/*" onChange={handlePhoto} className="text-xs text-gray-400 file:mr-2 file:bg-emerald-500/20 file:border-0 file:rounded-lg file:px-3 file:py-1.5 file:text-emerald-400 file:text-xs cursor-pointer" />
            {form.photo && <img src={form.photo} className="mt-2 w-16 h-16 rounded-xl object-cover border border-white/20" />}
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-4">
          <Btn variant="ghost" onClick={() => setShowForm(false)}>Annuler</Btn>
          <Btn onClick={save}>💾 Créer la Licence</Btn>
        </div>
      </Modal>

      {/* Print Modal */}
      <Modal open={!!printPlayer} onClose={() => setPrintPlayer(null)} title="Aperçu de la Licence" wide>
        {printPlayer && <LicensePrint player={printPlayer} team={teamForPrint} onClose={() => setPrintPlayer(null)} />}
      </Modal>
    </div>
  );
}

// ============================================================
// PAGE: MATCHS
// ============================================================
function Matches({ state, dispatch }) {
  const [showForm, setShowForm] = useState(false);
  const [showValidate, setShowValidate] = useState(null);
  const [filterCat, setFilterCat] = useState("Toutes");
  const [form, setForm] = useState({ category: "U17", journee: 1, homeId: "", awayId: "", date: "", heure: "15:00", terrain: "", arbitre: "" });
  const [vForm, setVForm] = useState({ scoreHome: 0, scoreAway: 0, buteurs: [], passeurs: [], cartonsJ: [], cartonsR: [] });
  const [tempBut, setTempBut] = useState({ playerId: "", minute: "", type: "normal" });
  const [tempPasseur, setTempPasseur] = useState({ playerId: "", minute: "" });
  const [tempJaune, setTempJaune] = useState({ playerId: "", minute: "" });
  const [tempRouge, setTempRouge] = useState({ playerId: "", minute: "" });

  const filtered = state.matches.filter(m => filterCat === "Toutes" || m.category === filterCat)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const saveMatch = () => {
    if (!form.homeId || !form.awayId) return;
    dispatch({ type: "ADD_MATCH", payload: { ...form, id: generateId("M"), status: "Programmé", scoreHome: null, scoreAway: null, buteurs: [], passeurs: [], cartonsJ: [], cartonsR: [] } });
    setShowForm(false);
  };

  const openValidate = (m) => {
    setShowValidate(m);
    setVForm({ scoreHome: m.scoreHome || 0, scoreAway: m.scoreAway || 0, buteurs: [...m.buteurs], passeurs: [...m.passeurs], cartonsJ: [...m.cartonsJ], cartonsR: [...m.cartonsR] });
  };

  const validateMatch = () => {
    const updated = { ...showValidate, ...vForm, status: "Terminé" };
    dispatch({ type: "VALIDATE_MATCH", payload: updated });
    setShowValidate(null);
  };

  const matchPlayers = showValidate ? state.players.filter(p => p.teamId === showValidate.homeId || p.teamId === showValidate.awayId) : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-white">Matchs</h2>
        <Btn onClick={() => setShowForm(true)}>+ Programmer Match</Btn>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        {["Toutes", ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setFilterCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${filterCat === c ? "bg-emerald-500 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(m => {
          const home = state.teams.find(t => t.id === m.homeId);
          const away = state.teams.find(t => t.id === m.awayId);
          return (
            <div key={m.id} className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-2 mb-3">
                <Badge color="blue">{m.category}</Badge>
                <span className="text-xs text-gray-500">Journée {m.journee}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">{m.date} {m.heure}</span>
                <span className="text-xs text-gray-500">• {m.terrain}</span>
                <div className="ml-auto"><Badge color={m.status === "Terminé" ? "gray" : m.status === "Programmé" ? "green" : "yellow"}>{m.status}</Badge></div>
              </div>
              <div className="flex items-center justify-center gap-6">
                <div className="text-right flex-1">
                  <div className="font-bold text-white text-lg">{home?.name || "?"}</div>
                </div>
                <div className="text-center">
                  {m.status === "Terminé" ? (
                    <div className="text-3xl font-black text-white px-4 py-1 rounded-xl bg-white/5">{m.scoreHome} - {m.scoreAway}</div>
                  ) : (
                    <div className="text-gray-500 text-xl font-bold">VS</div>
                  )}
                </div>
                <div className="text-left flex-1">
                  <div className="font-bold text-white text-lg">{away?.name || "?"}</div>
                </div>
              </div>
              {m.status === "Terminé" && m.buteurs.length > 0 && (
                <div className="mt-3 text-xs text-gray-400 text-center">
                  ⚽ {m.buteurs.map(b => {
                    const p = state.players.find(pl => pl.id === b.playerId);
                    return p ? `${p.prenom} ${p.nom} (${b.minute}')` : "?";
                  }).join(", ")}
                </div>
              )}
              {m.status !== "Terminé" && (
                <div className="flex justify-center mt-3">
                  <Btn small onClick={() => openValidate(m)}>✅ Valider Résultat</Btn>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Programme Match */}
      <Modal open={showForm} onClose={() => setShowForm(false)} title="Programmer un Match">
        <Select label="Catégorie" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </Select>
        <Input label="Journée N°" type="number" value={form.journee} onChange={e => setForm({ ...form, journee: +e.target.value })} />
        <Select label="Équipe Domicile" value={form.homeId} onChange={e => setForm({ ...form, homeId: e.target.value })}>
          <option value="">-- Sélectionner --</option>
          {state.teams.filter(t => t.category === form.category).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </Select>
        <Select label="Équipe Extérieur" value={form.awayId} onChange={e => setForm({ ...form, awayId: e.target.value })}>
          <option value="">-- Sélectionner --</option>
          {state.teams.filter(t => t.category === form.category && t.id !== form.homeId).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </Select>
        <Input label="Date" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <Input label="Heure" type="time" value={form.heure} onChange={e => setForm({ ...form, heure: e.target.value })} />
        <Input label="Terrain" value={form.terrain} onChange={e => setForm({ ...form, terrain: e.target.value })} />
        <Input label="Arbitre" value={form.arbitre} onChange={e => setForm({ ...form, arbitre: e.target.value })} />
        <div className="flex gap-3 justify-end mt-4">
          <Btn variant="ghost" onClick={() => setShowForm(false)}>Annuler</Btn>
          <Btn onClick={saveMatch}>💾 Programmer</Btn>
        </div>
      </Modal>

      {/* Valider Résultat */}
      <Modal open={!!showValidate} onClose={() => setShowValidate(null)} title="Valider le Résultat" wide>
        {showValidate && (
          <>
            <div className="flex items-center justify-center gap-6 mb-4">
              <div className="text-right flex-1 font-bold text-white">{state.teams.find(t => t.id === showValidate.homeId)?.name}</div>
              <div className="flex items-center gap-3">
                <input type="number" min="0" value={vForm.scoreHome} onChange={e => setVForm({ ...vForm, scoreHome: +e.target.value })}
                  className="w-14 text-center text-2xl font-black text-white bg-white/10 border border-white/20 rounded-xl py-2" />
                <span className="text-gray-500 font-bold">-</span>
                <input type="number" min="0" value={vForm.scoreAway} onChange={e => setVForm({ ...vForm, scoreAway: +e.target.value })}
                  className="w-14 text-center text-2xl font-black text-white bg-white/10 border border-white/20 rounded-xl py-2" />
              </div>
              <div className="text-left flex-1 font-bold text-white">{state.teams.find(t => t.id === showValidate.awayId)?.name}</div>
            </div>

            {/* Buteurs */}
            <div className="mb-4">
              <div className="text-xs font-bold text-gray-400 mb-2 uppercase">⚽ Buteurs</div>
              {vForm.buteurs.map((b, i) => {
                const p = state.players.find(pl => pl.id === b.playerId);
                return (
                  <div key={i} className="flex items-center gap-2 mb-1 text-sm text-gray-300">
                    <span>{p ? `${p.prenom} ${p.nom}` : "?"}</span>
                    <span className="text-gray-500">{b.minute}'</span>
                    <Badge color="green">{b.type}</Badge>
                    <button onClick={() => setVForm({ ...vForm, buteurs: vForm.buteurs.filter((_, j) => j !== i) })} className="text-red-400 ml-auto">✕</button>
                  </div>
                );
              })}
              <div className="flex gap-2 mt-2">
                <select value={tempBut.playerId} onChange={e => setTempBut({ ...tempBut, playerId: e.target.value })}
                  className="flex-1 bg-[#1a1f3a] border border-white/10 rounded-lg px-2 py-1.5 text-white text-xs">
                  <option value="">Joueur</option>
                  {matchPlayers.map(p => <option key={p.id} value={p.id}>{p.prenom} {p.nom}</option>)}
                </select>
                <input type="number" placeholder="Min" value={tempBut.minute} onChange={e => setTempBut({ ...tempBut, minute: e.target.value })}
                  className="w-16 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-white text-xs" />
                <select value={tempBut.type} onChange={e => setTempBut({ ...tempBut, type: e.target.value })}
                  className="bg-[#1a1f3a] border border-white/10 rounded-lg px-2 py-1.5 text-white text-xs">
                  <option value="normal">Normal</option><option value="penalty">Penalty</option><option value="csc">CSC</option>
                </select>
                <Btn small onClick={() => { if (tempBut.playerId) { setVForm({ ...vForm, buteurs: [...vForm.buteurs, { ...tempBut }] }); setTempBut({ playerId: "", minute: "", type: "normal" }); } }}>+</Btn>
              </div>
            </div>

            {/* Cartons */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs font-bold text-gray-400 mb-2 uppercase">🟨 Cartons Jaunes</div>
                {vForm.cartonsJ.map((c, i) => {
                  const p = state.players.find(pl => pl.id === c.playerId);
                  return <div key={i} className="flex items-center gap-1 mb-1 text-xs text-gray-300">
                    <span>{p ? `${p.nom}` : "?"}</span><span className="text-gray-500">{c.minute}'</span>
                    <button onClick={() => setVForm({ ...vForm, cartonsJ: vForm.cartonsJ.filter((_, j) => j !== i) })} className="text-red-400 ml-auto text-xs">✕</button>
                  </div>;
                })}
                <div className="flex gap-1 mt-1">
                  <select value={tempJaune.playerId} onChange={e => setTempJaune({ ...tempJaune, playerId: e.target.value })}
                    className="flex-1 bg-[#1a1f3a] border border-white/10 rounded-lg px-2 py-1 text-white text-xs">
                    <option value="">Joueur</option>
                    {matchPlayers.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
                  </select>
                  <input type="number" placeholder="Min" value={tempJaune.minute} onChange={e => setTempJaune({ ...tempJaune, minute: e.target.value })}
                    className="w-14 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-white text-xs" />
                  <Btn small onClick={() => { if (tempJaune.playerId) { setVForm({ ...vForm, cartonsJ: [...vForm.cartonsJ, { ...tempJaune }] }); setTempJaune({ playerId: "", minute: "" }); } }}>+</Btn>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 mb-2 uppercase">🟥 Cartons Rouges</div>
                {vForm.cartonsR.map((c, i) => {
                  const p = state.players.find(pl => pl.id === c.playerId);
                  return <div key={i} className="flex items-center gap-1 mb-1 text-xs text-gray-300">
                    <span>{p ? `${p.nom}` : "?"}</span><span className="text-gray-500">{c.minute}'</span>
                    <button onClick={() => setVForm({ ...vForm, cartonsR: vForm.cartonsR.filter((_, j) => j !== i) })} className="text-red-400 ml-auto text-xs">✕</button>
                  </div>;
                })}
                <div className="flex gap-1 mt-1">
                  <select value={tempRouge.playerId} onChange={e => setTempRouge({ ...tempRouge, playerId: e.target.value })}
                    className="flex-1 bg-[#1a1f3a] border border-white/10 rounded-lg px-2 py-1 text-white text-xs">
                    <option value="">Joueur</option>
                    {matchPlayers.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
                  </select>
                  <input type="number" placeholder="Min" value={tempRouge.minute} onChange={e => setTempRouge({ ...tempRouge, minute: e.target.value })}
                    className="w-14 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-white text-xs" />
                  <Btn small onClick={() => { if (tempRouge.playerId) { setVForm({ ...vForm, cartonsR: [...vForm.cartonsR, { ...tempRouge }] }); setTempRouge({ playerId: "", minute: "" }); } }}>+</Btn>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end mt-4">
              <Btn variant="ghost" onClick={() => setShowValidate(null)}>Annuler</Btn>
              <Btn onClick={validateMatch}>✅ Valider le Match</Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

// ============================================================
// PAGE: CLASSEMENTS
// ============================================================
function Classements({ state }) {
  const [activeCat, setActiveCat] = useState("U17");
  const classement = computeClassement(state.teams, state.matches, activeCat);

  return (
    <div>
      <h2 className="text-2xl font-black text-white mb-6">Classements</h2>
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setActiveCat(c)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${activeCat === c ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.06)" }}>
              {["#", "Équipe", "MJ", "G", "N", "P", "BP", "BC", "Diff", "Pts"].map(h => (
                <th key={h} className="px-3 py-3 text-xs font-bold text-gray-400 uppercase text-center first:text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {classement.length === 0 ? (
              <tr><td colSpan={10} className="text-center text-gray-500 py-8">Aucune équipe dans cette catégorie</td></tr>
            ) : classement.map((row, i) => (
              <tr key={row.team.id} className="border-t border-white/5 hover:bg-white/3 transition-colors">
                <td className="px-3 py-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i === 0 ? "bg-yellow-500 text-black" : i === 1 ? "bg-gray-400 text-black" : i === 2 ? "bg-orange-600 text-white" : "bg-white/10 text-gray-400"}`}>{i + 1}</span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${row.team.color1}55, ${row.team.color2}55)`, border: `1.5px solid ${row.team.color1}` }}>
                      {row.team.name.charAt(0)}
                    </div>
                    <span className="text-white font-semibold text-sm">{row.team.name}</span>
                  </div>
                </td>
                {[row.mj, row.g, row.n, row.p, row.bp, row.bc].map((v, j) => (
                  <td key={j} className="px-3 py-3 text-center text-sm text-gray-300">{v}</td>
                ))}
                <td className="px-3 py-3 text-center text-sm font-semibold" style={{ color: (row.bp - row.bc) > 0 ? "#4ade80" : (row.bp - row.bc) < 0 ? "#f87171" : "#9ca3af" }}>
                  {(row.bp - row.bc) > 0 ? "+" : ""}{row.bp - row.bc}
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="bg-emerald-500/20 text-emerald-300 font-black text-sm px-2 py-0.5 rounded-lg border border-emerald-500/30">{row.pts}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// PAGE: STATISTIQUES
// ============================================================
function Stats({ state }) {
  const topButeurs = [...state.players].sort((a, b) => b.buts - a.buts).slice(0, 10);
  const topPasseurs = [...state.players].sort((a, b) => b.passes - a.passes).slice(0, 10);
  const topCartonsJ = [...state.players].sort((a, b) => b.cartonsJ - a.cartonsJ).slice(0, 5);
  const topCartonsR = [...state.players].sort((a, b) => b.cartonsR - a.cartonsR).filter(p => p.cartonsR > 0).slice(0, 5);
  const suspensions = computeSuspensions(state.players, state.matches);

  const TopList = ({ title, players, key1, label1, emoji }) => (
    <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
      <h3 className="font-bold text-white mb-4 text-lg">{emoji} {title}</h3>
      {players.filter(p => p[key1] > 0).map((p, i) => {
        const team = state.teams.find(t => t.id === p.teamId);
        const maxVal = players[0][key1] || 1;
        return (
          <div key={p.id} className="mb-3">
            <div className="flex items-center gap-3 mb-1">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${i === 0 ? "bg-yellow-500 text-black" : i === 1 ? "bg-gray-400 text-black" : i === 2 ? "bg-orange-600 text-white" : "bg-white/10 text-gray-400"}`}>{i + 1}</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{p.prenom} {p.nom}</div>
                <div className="text-xs text-gray-500 truncate">{team?.name} · {p.category}</div>
              </div>
              <div className="font-black text-lg text-white">{p[key1]}</div>
              <div className="text-xs text-gray-500">{label1}</div>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all" style={{ width: `${(p[key1] / maxVal) * 100}%` }} />
            </div>
          </div>
        );
      })}
      {players.filter(p => p[key1] > 0).length === 0 && <div className="text-gray-500 text-sm text-center py-4">Aucune donnée</div>}
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-black text-white mb-6">Statistiques & Tops</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <TopList title="Meilleurs Buteurs" players={topButeurs} key1="buts" label1="buts" emoji="⚽" />
        <TopList title="Meilleurs Passeurs" players={topPasseurs} key1="passes" label1="passes" emoji="🅰️" />
        <TopList title="Cartons Jaunes" players={topCartonsJ} key1="cartonsJ" label1="jaunes" emoji="🟨" />
        <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <h3 className="font-bold text-white mb-4 text-lg">🚨 Suspensions Actives</h3>
          {suspensions.length === 0 ? (
            <div className="text-gray-500 text-sm text-center py-4">Aucune suspension</div>
          ) : suspensions.map((s, i) => {
            const team = state.teams.find(t => t.id === s.player.teamId);
            return (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">🚫</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{s.player.prenom} {s.player.nom}</div>
                  <div className="text-xs text-gray-500">{team?.name} · {s.player.category}</div>
                </div>
                <div className="text-right">
                  <Badge color="red">{s.reason}</Badge>
                  <div className="text-xs text-gray-500 mt-1">{s.matches} match(s)</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// REDUCER
// ============================================================
function reducer(state, action) {
  switch (action.type) {
    case "ADD_TEAM":
      return { ...state, teams: [...state.teams, action.payload] };
    case "UPDATE_TEAM":
      return { ...state, teams: state.teams.map(t => t.id === action.payload.id ? action.payload : t) };
    case "DELETE_TEAM":
      return { ...state, teams: state.teams.filter(t => t.id !== action.payload) };
    case "ADD_PLAYER": {
      const cat = action.payload.category;
      const newSeq = { ...state.playerSeq, [cat]: (state.playerSeq[cat] || 1) + 1 };
      return { ...state, players: [...state.players, action.payload], playerSeq: newSeq };
    }
    case "ADD_MATCH":
      return { ...state, matches: [...state.matches, action.payload] };
    case "VALIDATE_MATCH": {
      const m = action.payload;
      // Update player stats
      let players = [...state.players];
      m.buteurs.forEach(b => {
        players = players.map(p => p.id === b.playerId ? { ...p, buts: p.buts + 1 } : p);
      });
      m.passeurs.forEach(b => {
        players = players.map(p => p.id === b.playerId ? { ...p, passes: p.passes + 1 } : p);
      });
      m.cartonsJ.forEach(b => {
        players = players.map(p => p.id === b.playerId ? { ...p, cartonsJ: p.cartonsJ + 1 } : p);
      });
      m.cartonsR.forEach(b => {
        players = players.map(p => p.id === b.playerId ? { ...p, cartonsR: p.cartonsR + 1 } : p);
      });
      // Increment matchs joués
      const allIds = new Set([...m.buteurs, ...m.passeurs, ...m.cartonsJ, ...m.cartonsR].map(x => x.playerId));
      players = players.map(p => (p.teamId === m.homeId || p.teamId === m.awayId) ? { ...p, matchsJoues: p.matchsJoues + 1 } : p);
      return { ...state, matches: state.matches.map(ma => ma.id === m.id ? m : ma), players };
    }
    default:
      return state;
  }
}

// ============================================================
// APP PRINCIPALE
// ============================================================
const PAGES = [
  { id: "dashboard", label: "Tableau de Bord", icon: "📊" },
  { id: "teams", label: "Équipes", icon: "🏟️" },
  { id: "players", label: "Joueurs & Licences", icon: "👤" },
  { id: "matches", label: "Matchs", icon: "⚽" },
  { id: "classements", label: "Classements", icon: "🏆" },
  { id: "stats", label: "Statistiques", icon: "📈" },
];

export default function App() {
  const [appState, setAppState] = useState(initialState);
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const dispatchFn = (action) => {
    setAppState(prev => reducer(prev, action));
  };

  const pages = {
    dashboard: <Dashboard state={appState} dispatch={dispatchFn} />,
    teams: <Teams state={appState} dispatch={dispatchFn} />,
    players: <Players state={appState} dispatch={dispatchFn} />,
    matches: <Matches state={appState} dispatch={dispatchFn} />,
    classements: <Classements state={appState} />,
    stats: <Stats state={appState} />,
  };

  return (
    <div className="min-h-screen flex" style={{
      background: "linear-gradient(135deg, #050810 0%, #0a0e1f 50%, #060c18 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-16"} flex-shrink-0 transition-all duration-300 flex flex-col`}
        style={{ background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
        {/* Logo */}
        <div className="p-4 border-b border-white/6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-black"
              style={{ background: "transparent" }}><img src="data:image/png;base64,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" alt="FEGAFOOT" className="w-full h-full object-contain" /></div>
            {sidebarOpen && (
              <div>
                <div className="text-white font-black text-sm leading-tight">SOUS-LIGUES</div>
                <div className="text-emerald-400 text-xs font-semibold">GABON</div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1">
          {PAGES.map(p => (
            <button key={p.id} onClick={() => setPage(p.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${page === p.id
                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"}`}>
              <span className="text-lg flex-shrink-0">{p.icon}</span>
              {sidebarOpen && <span>{p.label}</span>}
            </button>
          ))}
        </nav>

        {/* Toggle sidebar */}
        <div className="p-3 border-t border-white/6">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all text-lg">
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="px-6 py-4 flex items-center justify-between flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.01)" }}>
          <div>
            <h1 className="text-white font-black text-xl">
              {PAGES.find(p => p.id === page)?.icon} {PAGES.find(p => p.id === page)?.label}
            </h1>
            <div className="text-gray-500 text-xs mt-0.5">Fédération Gabonaise de Football · Saison 2024/2025</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs text-gray-500 bg-white/5 rounded-lg px-3 py-1.5 border border-white/8">
              👤 Administrateur
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {pages[page]}
        </div>
      </main>
    </div>
  );
}
