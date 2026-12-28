import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import './step6.css';
import './step4.css';
import {
  Activity, BarChart3, Bell, ChevronRight, CircleHelp, Database, Gauge, Crown,
  Globe2, LayoutDashboard, LockKeyhole, Menu, Plane, Radio, Settings,
  ShieldCheck, TimerReset, X, RefreshCw
} from 'lucide-react';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const providers = [
  { id: 'SPRIBE', name: 'Aviator SPRIBE', short: 'SPRIBE', kind: 'engine' },
  { id: 'STUDIO', name: 'Aviator Studio', short: 'STUDIO', kind: 'engine' }
];
const books = ['BET261', '1XBET', 'FLASHBET'];
const icons = [LayoutDashboard, Gauge, TimerReset, Radio, Database, ShieldCheck, Crown];

const dict = {
  fr: {
    nav: ['Tableau de bord','Analyses','Historique','Live monitor','Centre API','Administration','Abonnement'],
    overline:'CENTRE DE CONTRÔLE', title:'Tableau de bord', hello:'Bienvenue sur votre espace d’analyse.',
    waiting:'En attente', connected:'Connecté', noData:'Aucune donnée authentique',
    noDataText:'Les modules SPRIBE et STUDIO sont prêts. Les données apparaîtront après activation d’une API officielle autorisée.',
    games:'MOTEURS DE JEU', books:'PLATEFORMES', quick:'ACCÈS RAPIDE',
    prediction:'Analyses statistiques', predictionText:'Analyse descriptive des rounds vérifiés. Aucun résultat futur ne peut être garanti.',
    history:'Historique des rounds', historyText:'Rounds vérifiés enregistrés depuis les sources connectées.',
    live:'Live monitor', liveText:'Le flux temps réel sera disponible après configuration du connecteur officiel.',
    apiTitle:'Centre API', apiText:'État des connecteurs et des services.',
    admin:'Administration', adminText:'Espace réservé aux administrateurs.',
    disclaimer:'Les multiplicateurs passés ne permettent pas de prédire avec certitude le prochain round. Aucune garantie de gain.',
    empty:'Aucun round vérifié', configure:'Configuration requise', source:'Source', type:'Type', state:'État',
    engine:'Moteur de jeu', bookmaker:'Bookmaker', pending:'API en attente', notConnected:'Non connecté',
    noSignals:'Aucune analyse disponible', noSignalsText:'Les statistiques seront calculées uniquement à partir de rounds authentiques validés.',
    rounds:'Rounds enregistrés', average:'Multiplicateur moyen', last:'Dernier round', unavailable:'Non disponible',
    adminGate:'Accès administrateur', adminGateText:'L’authentification administrateur sera configurée dans une étape dédiée.',
    menu:'Menu', online:'Interface prête', version:'VERSION 0.4.0', search:'Rechercher',
    choose:'Choisir un moteur', refresh:'Actualiser', sample:'Échantillon', avg:'Moyenne', bands:'Répartition historique',
    date:'Date / heure', multiplier:'Multiplicateur', round:'ID du round', validation:'Validation',
    backend:'Backend', apiStatus:'Statut API', pendingData:'En attente des données officielles',
    unavailableApi:'API non configurée', noDb:'Service de base de données non configuré',
    noDataStats:'Pas encore de données statistiques vérifiées.',
    disclaimerStats:'Ces chiffres décrivent uniquement les rounds passés.',
    membership:'Abonnement', membershipText:'Consultez votre formule et le statut de votre accès.', free:'FREE', premium:'PREMIUM', active:'Actif', pendingPlan:'En attente', noPlan:'Aucun abonnement Premium actif', planInfo:'La formule Free donne accès aux fonctions de base. Premium sera activé après validation.', requestPremium:'Demander Premium', premiumOnly:'Accès Premium', premiumDesc:'Les fonctionnalités Premium seront disponibles après activation de votre abonnement.', currentPlan:'Formule actuelle', renewAt:'Expiration', notSet:'Non renseignée', account:'Compte', upgradeNotice:'Aucune transaction n’est effectuée depuis cette interface. L’activation Premium doit être confirmée par un administrateur.'
  },
  mg: {
    nav: ['Dashboard','Analyse statistique','Historique','Live monitor','Foibe API','Administration','Abonnement'],
    overline:'FOIBE FITANTANANA', title:'Dashboard', hello:'Tongasoa eto amin’ny sehatra fandinihana.',
    waiting:'Miandry', connected:'Mifandray', noData:'Tsy mbola misy données voamarina',
    noDataText:'Vonona ny modules SPRIBE sy STUDIO. Hiseho ny données rehefa ampandehanana ny API ofisialy nahazoana alalana.',
    games:'MOTEURS DE JEU', books:'PLATEFORMES', quick:'FANDEHANA HAINGANA',
    prediction:'Analyse statistique', predictionText:'Famakafakana ireo rounds voamarina ihany. Tsy misy antoka momba ny vokatra manaraka.',
    history:'Historique des rounds', historyText:'Ireo rounds voamarina voatahiry avy amin’ny source mifandray.',
    live:'Live monitor', liveText:'Ho azo ampiasaina ny flux temps réel rehefa voarindra ny connecteur officiel.',
    apiTitle:'Foibe API', apiText:'Satan’ny connecteurs sy services.',
    admin:'Administration', adminText:'Sehatra natokana ho an’ny administrateur.',
    disclaimer:'Tsy ahafahana maminavina amin’ny antoka ny round manaraka ny multiplicateurs taloha. Tsy misy antoka hahazoana vola.',
    empty:'Tsy mbola misy round voamarina', configure:'Mbola mila configuration', source:'Source', type:'Karazana', state:'Sata',
    engine:'Moteur de jeu', bookmaker:'Bookmaker', pending:'Miandry API', notConnected:'Tsy mifandray',
    noSignals:'Tsy mbola misy analyse', noSignalsText:'Kajiana avy amin’ny rounds tena izy sy voamarina ihany ny statistika.',
    rounds:'Rounds voatahiry', average:'Multiplicateur moyen', last:'Round farany', unavailable:'Tsy misy',
    adminGate:'Fidirana administrateur', adminGateText:'Hapetraka amin’ny dingana manokana ny authentification administrateur.',
    menu:'Menu', online:'Vonona ny interface', version:'VERSION 0.4.0', search:'Hikaroka',
    choose:'Misafidiana moteur', refresh:'Havaozy', sample:'Isan’ny données', avg:'Moyenne', bands:'Fizarana historique',
    date:'Daty / ora', multiplier:'Multiplicateur', round:'ID round', validation:'Fanamarinana',
    backend:'Backend', apiStatus:'Sata API', pendingData:'Miandry données ofisialy',
    unavailableApi:'Tsy mbola voarindra ny API', noDb:'Tsy mbola voarindra ny base de données',
    noDataStats:'Tsy mbola misy statistika avy amin’ny données voamarina.',
    disclaimerStats:'Ireo tarehimarika ireo dia mamaritra ny rounds efa lasa ihany.',
    membership:'Abonnement', membershipText:'Jereo eto ny formule sy ny satan’ny accès-nao.', free:'FREE', premium:'PREMIUM', active:'Miasa', pendingPlan:'Miandry', noPlan:'Tsy mbola misy abonnement Premium miasa', planInfo:'Ny formule Free dia manome accès fototra. Ny Premium dia alefa rehefa voamarina.', requestPremium:'Hangataka Premium', premiumOnly:'Accès Premium', premiumDesc:'Ho azo ampiasaina ny fonctionnalités Premium rehefa voa-activate ny abonnement.', currentPlan:'Formule ampiasaina', renewAt:'Daty farany', notSet:'Tsy voafaritra', account:'Kaonty', upgradeNotice:'Tsy misy fandoavam-bola atao eto. Mila fanamarinana avy amin’ny administrateur ny activation Premium.'
  }
};

async function api(path) {
  const response = await fetch(`${API_BASE}${path}`);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
  return body;
}

export default function App() {
  const [lang, setLang] = useState('fr');
  const [page, setPage] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [health, setHealth] = useState('checking');
  const [providerData, setProviderData] = useState([]);
  const [selected, setSelected] = useState('SPRIBE');
  const [rounds, setRounds] = useState([]);
  const [stats, setStats] = useState(null);
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [authError, setAuthError] = useState('');
  const [membership, setMembership] = useState(null);
  const [membershipLoading, setMembershipLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('MVola');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentBusy, setPaymentBusy] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [paymentRequests, setPaymentRequests] = useState([]);
  const t = dict[lang];

  const loadBase = async () => {
    try {
      await api('/api/health');
      setHealth('ready');
    } catch { setHealth('unavailable'); }
    try {
      const result = await api('/api/providers');
      setProviderData(result.providers || []);
    } catch (e) { setApiError(e.message); }
  };

  const loadProviderData = async (id = selected) => {
    setLoading(true);
    setApiError('');
    try {
      const [r, s] = await Promise.all([
        api(`/api/rounds?provider=${id}&limit=50`),
        api(`/api/stats?provider=${id}`)
      ]);
      setRounds(r.data || []);
      setStats(s.statistics || null);
      if (s.message) setApiError(s.message);
    } catch (e) {
      setRounds([]);
      setStats(null);
      setApiError(e.message);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadBase(); }, []);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const {data: listener} = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session || !supabase) return;
    let alive = true; setMembershipLoading(true);
    Promise.all([
      supabase.from('user_memberships').select('plan,status,starts_at,expires_at').eq('user_id', session.user.id).maybeSingle(),
      supabase.from('premium_payment_requests').select('id,method,amount,currency,transaction_reference,status,created_at').eq('user_id', session.user.id).order('created_at', {ascending:false}).limit(10)
    ]).then(([m,p]) => { if (!alive) return; setMembership(m.error ? null : m.data); setPaymentRequests(p.error ? [] : (p.data || [])); setMembershipLoading(false); });
    return () => { alive = false; };
  }, [session]);
  useEffect(() => { if (page === 1 || page === 2) loadProviderData(selected); }, [page, selected]);

  const nav = (index) => { setPage(index); setMobile(false); };
  const submitAuth = async (event) => {
    event.preventDefault(); setAuthBusy(true); setAuthError(''); setAuthMessage('');
    try {
      if (!supabase) throw new Error('Supabase non configuré. Vérifiez les variables VITE_SUPABASE_* .');
      if (authMode === 'signup') {
        const {data,error} = await supabase.auth.signUp({email:authEmail.trim(),password:authPassword});
        if (error) throw error;
        setAuthMessage(data.session ? 'Compte créé et connecté.' : 'Compte créé. Vérifiez votre e-mail pour confirmer l’inscription.');
      } else {
        const {error} = await supabase.auth.signInWithPassword({email:authEmail.trim(),password:authPassword});
        if (error) throw error;
        setAuthMessage('Connexion réussie.');
      }
    } catch(e) { setAuthError(e.message || 'Échec de l’authentification.'); }
    finally { setAuthBusy(false); }
  };
  const signOut = async () => { if (supabase) await supabase.auth.signOut(); setPage(0); };
  const submitPaymentRequest = async (event) => {
    event.preventDefault(); setPaymentBusy(true); setPaymentError(''); setPaymentMessage('');
    try {
      const amount = Number(paymentAmount);
      if (!Number.isFinite(amount) || amount <= 0) throw new Error(lang === 'mg' ? 'Ampidiro ny vola marina.' : 'Saisissez un montant valide.');
      if (!paymentReference.trim()) throw new Error(lang === 'mg' ? 'Ilaina ny référence transaction.' : 'La référence de transaction est obligatoire.');
      const {error} = await supabase.from('premium_payment_requests').insert({user_id:session.user.id,method:paymentMethod,amount,currency:'MGA',transaction_reference:paymentReference.trim()});
      if (error) throw error;
      setPaymentMessage(lang === 'mg' ? 'Voaray ny fangatahana. Miandry fanamarinana.' : 'Demande enregistrée. En attente de vérification.');
      setPaymentAmount(''); setPaymentReference('');
      const {data} = await supabase.from('premium_payment_requests').select('id,method,amount,currency,transaction_reference,status,created_at').eq('user_id',session.user.id).order('created_at',{ascending:false}).limit(10);
      setPaymentRequests(data || []);
    } catch(e) { setPaymentError(e.message || 'Erreur.'); }
    finally { setPaymentBusy(false); }
  };
  const title = t.nav[page];
  if (!session) return <AuthScreen lang={lang} setLang={setLang} mode={authMode} setMode={setAuthMode} email={authEmail} setEmail={setAuthEmail} password={authPassword} setPassword={setAuthPassword} busy={authBusy} message={authMessage} error={authError} onSubmit={submitAuth} configured={isSupabaseConfigured}/>;
  const statusFor = id => providerData.find(p => p.id === id)?.status || 'awaiting_official_api';

  return <div className="appFrame">
    <aside className={`sidebar ${mobile ? 'show' : ''}`}>
      <div className="sideBrand"><span className="brandMark"><Plane size={19}/></span><span>AVIATOR <b>PRO</b></span><button className="closeMenu" onClick={() => setMobile(false)}><X size={18}/></button></div>
      <div className="sideLabel">{t.menu}</div>
      <nav>{t.nav.map((item, i) => { const Icon = icons[i]; return <button key={item} className={`navItem ${page === i ? 'active' : ''}`} onClick={() => nav(i)}><Icon size={17}/><span>{item}</span>{page === i && <ChevronRight size={15}/>}</button>; })}</nav>
      <div className="sideBottom"><div className="sideSecure"><ShieldCheck size={17}/><span>Secure workspace<small>API-first architecture</small></span></div><small className="version">{t.version}</small></div>
    </aside>
    {mobile && <button className="scrim" onClick={() => setMobile(false)} aria-label="Close menu"/>}
    <main className="mainArea">
      <header className="mainTop"><button className="hamb" onClick={() => setMobile(true)}><Menu/></button><div className="crumb">AVIATOR PRO <span>/</span> {title.toUpperCase()}</div><div className="topActions"><span className="topStatus"><i/>{t.online}</span><button className="langSwitch" onClick={() => setLang(lang === 'fr' ? 'mg' : 'fr')}><Globe2 size={15}/>{lang.toUpperCase()}</button><button className="accountChip" onClick={signOut} title="Déconnexion">{session.user.email?.slice(0,2).toUpperCase() || 'U'} · Déconnexion</button></div></header>
      <div className="content">
        <div className="pageHead"><div><div className="overline">{t.overline}</div><h1>{page === 0 ? t.title : title}</h1><p>{[t.hello,t.predictionText,t.historyText,t.liveText,t.apiText,t.adminText][page]}</p></div><div className="headDate"><span>{t.backend.toUpperCase()}</span><b>{health === 'ready' ? 'ONLINE' : health === 'checking' ? 'CHECKING' : 'OFFLINE'}</b></div></div>
        {page === 0 ? <Dashboard t={t} nav={nav} health={health} statusFor={statusFor}/> :
          page === 1 ? <Analysis t={t} selected={selected} setSelected={setSelected} stats={stats} loading={loading} error={apiError} refresh={loadProviderData}/> :
          page === 2 ? <History t={t} selected={selected} setSelected={setSelected} rounds={rounds} loading={loading} error={apiError} refresh={loadProviderData}/> :
          page === 3 ? <Live t={t}/> :
          page === 4 ? <ApiCenter t={t} health={health} statusFor={statusFor}/> : page === 5 ? <Admin t={t} isAdmin={session.user.app_metadata?.role === 'admin'} email={session.user.email}/> : <Membership t={t} membership={membership} loading={membershipLoading} requests={paymentRequests} method={paymentMethod} setMethod={setPaymentMethod} amount={paymentAmount} setAmount={setPaymentAmount} reference={paymentReference} setReference={setPaymentReference} busy={paymentBusy} message={paymentMessage} error={paymentError} onSubmit={submitPaymentRequest}/>}
        <div className="disclaimer"><CircleHelp size={16}/><span>{t.disclaimer}</span></div>
        <footer className="mainFooter">AVIATOR PREDICTOR PRO <span>•</span> {t.version} <span>•</span> DATA INTEGRITY FIRST</footer>
      </div>
    </main>
  </div>;
}

function Status({children}) { return <span className="pill pending"><i/>{children}</span>; }
function Metric({icon: Icon, label, value, note}) { return <div className="metric"><div className="metricTop"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{note}</small></div>; }
function PanelTitle({title, action}) { return <div className="panelTitle"><h3>{title}</h3><span>{action}</span></div>; }
function Dashboard({t, nav, health, statusFor}) {
  return <>
    <div className="heroPanel"><div className="heroOrb"><Plane size={34}/></div><div className="heroCopy"><div className="overline gold">AVIATOR DATA INTELLIGENCE</div><h2>{t.noData}</h2><p>{t.noDataText}</p><div className="heroTags"><span><i/> {health === 'ready' ? 'BACKEND ONLINE' : 'BACKEND À VÉRIFIER'}</span><span><LockKeyhole size={12}/> SECURE CONNECTORS</span></div></div><div className="heroNumber">02<span>/02 ENGINES</span></div></div>
    <div className="metricGrid"><Metric icon={Activity} label={t.rounds} value="—" note={t.unavailable}/><Metric icon={BarChart3} label={t.average} value="—" note={t.unavailable}/><Metric icon={TimerReset} label={t.last} value="—" note={t.unavailable}/></div>
    <div className="twoCols"><section className="panel"><PanelTitle title={t.games} action="2 MODULES"/>{providers.map(p => <div className="sourceRow" key={p.id}><div className="sourceLogo">{p.short.slice(0,2)}</div><div className="sourceName"><b>{p.name}</b><small>{t.engine}</small></div><Status>{statusFor(p.id) === 'connected' ? t.connected : t.pending}</Status></div>)}</section><section className="panel"><PanelTitle title={t.books} action="3 SOURCES"/>{books.map(b => <div className="sourceRow" key={b}><div className="sourceLogo">{b.slice(0,2)}</div><div className="sourceName"><b>{b}</b><small>{t.bookmaker}</small></div><Status>{t.pending}</Status></div>)}</section></div>
    <section className="panel quickPanel"><PanelTitle title={t.quick} action="NAVIGATION"/><div className="quickLinks"><Quick icon={Gauge} title={t.prediction} onClick={() => nav(1)}/><Quick icon={TimerReset} title={t.history} onClick={() => nav(2)}/><Quick icon={Radio} title={t.live} onClick={() => nav(3)}/><Quick icon={Database} title={t.apiTitle} onClick={() => nav(4)}/></div></section>
  </>;
}
function Quick({icon: Icon, title, onClick}) { return <button className="quickLink" onClick={onClick}><span><Icon size={18}/></span><b>{title}</b><ChevronRight size={15}/></button>; }
function EngineSelect({selected, setSelected}) { return <select className="engineSelect" value={selected} onChange={e => setSelected(e.target.value)}><option value="SPRIBE">Aviator SPRIBE</option><option value="STUDIO">Aviator Studio</option></select>; }
function Analysis({t, selected, setSelected, stats, loading, error, refresh}) {
  const bands = stats?.bands ? Object.entries(stats.bands) : [];
  return <section className="panel largePanel"><PanelTitle title={t.prediction} action="HISTORICAL DATA ONLY"/>
    <div className="dataToolbar"><EngineSelect selected={selected} setSelected={setSelected}/><button className="refreshBtn" onClick={() => refresh(selected)} disabled={loading}><RefreshCw size={15}/>{loading ? '...' : t.refresh}</button></div>
    {error && <p className="apiNotice">{error}</p>}
    {stats ? <><div className="metricGrid"><Metric icon={Database} label={t.sample} value={stats ? String(stats.sampleSize ?? '—') : '—'} note="VERIFIED ROUNDS"/><Metric icon={Gauge} label={t.avg} value={`${stats.averageMultiplier}x`} note={selected}/></div><h3 className="subHeading">{t.bands}</h3><div className="bandList">{bands.map(([key, item]) => <div className="bandRow" key={key}><span>{key}</span><div className="bandTrack"><i style={{width:`${item.percentage}%`}}/></div><b>{item.percentage}%</b><small>{item.count}</small></div>)}</div></> : <div className="emptyState"><div className="emptyIcon"><BarChart3 size={25}/></div><h3>{t.noSignals}</h3><p>{error || t.noDataStats}</p><span><i/> {t.pendingData}</span></div>}
    <p className="smallDisclaimer">{t.disclaimerStats}</p>
  </section>;
}
function History({t, selected, setSelected, rounds, loading, error, refresh}) {
  return <section className="panel largePanel"><PanelTitle title={t.history} action={`${rounds.length} ROUNDS`}/><div className="dataToolbar"><EngineSelect selected={selected} setSelected={setSelected}/><button className="refreshBtn" onClick={() => refresh(selected)} disabled={loading}><RefreshCw size={15}/>{loading ? '...' : t.refresh}</button></div>{error && <p className="apiNotice">{error}</p>}
    <div className="tableHead historyTable"><span>{t.round}</span><span>{t.multiplier}</span><span>{t.date}</span><span>{t.validation}</span></div>
    {rounds.length ? rounds.map(row => <div className="historyRow" key={`${row.provider}-${row.external_id}`}><span>{row.external_id}</span><b>{Number(row.multiplier).toFixed(2)}x</b><span>{new Date(row.played_at).toLocaleString()}</span><span className="verified">VERIFIED</span></div>) : <div className="emptyState"><div className="emptyIcon"><TimerReset size={25}/></div><h3>{t.empty}</h3><p>{error || t.historyText}</p><span><i/> {loading ? 'LOADING' : t.pendingData}</span></div>}
  </section>;
}
function Live({t}) { return <section className="panel largePanel"><PanelTitle title={t.live} action="WEBSOCKET · PENDING"/><div className="liveStage"><div className="radar"><div/><div/><Plane size={28}/></div><h2>LIVE MONITOR</h2><p>{t.liveText}</p><Status>{t.notConnected}</Status></div></section>; }
function ApiCenter({t, health, statusFor}) { return <section className="panel largePanel"><PanelTitle title={t.apiTitle} action="PROVIDER STATUS"/><div className="apiSummary"><div><span>BACKEND</span><b>{health === 'ready' ? 'ONLINE' : 'OFFLINE'}</b></div><div><span>SPRIBE</span><b>{statusFor('SPRIBE')}</b></div><div><span>STUDIO</span><b>{statusFor('STUDIO')}</b></div></div><div className="apiNotice">{t.unavailableApi}. {t.pendingData}.</div></section>; }
function Admin({t,isAdmin,email}) { return <section className="panel largePanel"><PanelTitle title={t.admin} action="ROLE PROTECTED"/><div className="emptyState"><div className="emptyIcon"><ShieldCheck size={25}/></div><h3>{isAdmin ? 'Administrateur authentifié' : t.adminGate}</h3><p>{isAdmin ? `Session admin active : ${email}. Les opérations sensibles doivent être exécutées côté serveur.` : `Session connectée : ${email}. Votre compte ne possède pas le rôle admin dans les claims sécurisés Supabase.`}</p></div></section>; }
function Membership({t,membership,loading,requests,method,setMethod,amount,setAmount,reference,setReference,busy,message,error,onSubmit}) {
  const premium = membership?.plan === 'premium' && membership?.status === 'active' && (!membership.expires_at || new Date(membership.expires_at) > new Date());
  const mg = t.nav[0] === 'Dashboard';
  const statusLabel = (s) => s === 'approved' ? (mg?'Nekena':'Approuvée') : s === 'rejected' ? (mg?'Nolavina':'Refusée') : (mg?'Miandry':'En attente');
  return <section className="panel largePanel"><PanelTitle title={t.membership} action="PREMIUM ACCESS"/><p className="membershipIntro">{t.membershipText}</p>
    <div className={`planCard ${premium?'isPremium':''}`}><div className="planTop"><span className="planIcon"><Crown size={21}/></span><span className="planBadge">{loading?'...':premium?t.premium:t.free}</span></div>
      <h2>{loading?'Chargement…':premium?'Premium':'Free'}</h2><p>{premium?t.premiumDesc:t.planInfo}</p>
      <div className="planMeta"><span>{t.currentPlan}</span><b>{loading?'…':premium?t.active:t.free}</b></div>
      <div className="planMeta"><span>{t.renewAt}</span><b>{membership?.expires_at?new Date(membership.expires_at).toLocaleDateString() : t.notSet}</b></div>
    </div>
    {!premium && <div className="panel paymentPanel"><PanelTitle title={mg?'Fangatahana Premium':'Demande Premium'} action="MANUAL VERIFICATION"/><p>{mg?'Rehefa vita ny paiement amin’ny fomba efa nankatoavin’ny tompon’andraikitra, fenoy eto ny antsipiriany.':'Après avoir payé par un moyen communiqué par l’administrateur, renseignez les détails ci-dessous.'}</p>
      <form className="paymentForm" onSubmit={onSubmit}>
        <label>{mg?'Fomba fandoavana':'Moyen de paiement'}<select value={method} onChange={e=>setMethod(e.target.value)}><option>MVola</option><option>Orange Money</option><option>Yas</option><option>Autre</option></select></label>
        <label>{mg?'Vola (MGA)':'Montant (MGA)'}<input type="number" min="1" step="1" required value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Ex. 10000"/></label>
        <label>{mg?'Référence transaction':'Référence de transaction'}<input required value={reference} onChange={e=>setReference(e.target.value)} placeholder="ID / référence du paiement"/></label>
        <button className="premiumRequest" disabled={busy}>{busy?'...':mg?'Alefa ny fangatahana':'Envoyer la demande'}</button>
      </form>
      {message&&<p className="authMessage">{message}</p>}{error&&<p className="authError">{error}</p>}
    </div>}
    <div className="panel paymentPanel"><PanelTitle title={mg?'Tantaran’ny fangatahana':'Historique des demandes'} action={`${requests.length} / 10`}/>
      {requests.length ? requests.map(r=><div className="paymentHistoryRow" key={r.id}><div><b>{r.method} · {Number(r.amount).toLocaleString()} {r.currency}</b><small>{r.transaction_reference} · {new Date(r.created_at).toLocaleString()}</small></div><span className={`paymentStatus ${r.status}`}>{statusLabel(r.status)}</span></div>) : <p className="membershipIntro">{mg?'Tsy mbola misy fangatahana.':'Aucune demande enregistrée.'}</p>}
    </div>
    <p className="apiNotice">{t.upgradeNotice} {mg?'Aza mandoa vola raha tsy nahazo toromarika ofisialy avy amin’ny administrateur.':'Ne payez rien sans instructions officielles de l’administrateur. Aucun paiement n’est encaissé automatiquement.'}</p>
  </section>;
}
function AuthScreen({lang,setLang,mode,setMode,email,setEmail,password,setPassword,busy,message,error,onSubmit,configured}) {
 const mg=lang==='mg'; return <main className="authShell"><section className="authCard"><div className="authBrand"><span className="brandMark"><Plane size={20}/></span><span>AVIATOR <b>PRO</b></span></div><div className="overline">SECURE ACCESS</div><h1>{mode==='signin'?(mg?'Tongasoa indray':'Bienvenue'):(mg?'Mamorona kaonty':'Créer un compte')}</h1><p>{mg?'Midira amin’ny espace personnel sécurisé.':'Connectez-vous à votre espace personnel sécurisé.'}</p>
 {!configured&&<p className="apiNotice">Supabase n’est pas configuré. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY.</p>}
 <form onSubmit={onSubmit} className="authForm"><label>E-mail<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="nom@exemple.com"/></label><label>{mg?'Tenimiafina':'Mot de passe'}<input type="password" autoComplete={mode==='signin'?'current-password':'new-password'} minLength="6" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="6 caractères minimum"/></label><button className="authSubmit" disabled={busy||!configured}>{busy?'...':mode==='signin'?'Se connecter':'Créer mon compte'}</button></form>
 {error&&<p className="authError">{error}</p>}{message&&<p className="authMessage">{message}</p>}<button className="authToggle" onClick={()=>setMode(mode==='signin'?'signup':'signin')}>{mode==='signin'?'Créer un compte':'J’ai déjà un compte'}</button><button className="authLang" onClick={()=>setLang(mg?'fr':'mg')}>{mg?'FR':'MG'}</button><small className="authFoot">AVIATOR PREDICTOR PRO · SECURE SESSION</small></section></main>;
}
