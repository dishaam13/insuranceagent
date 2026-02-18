"use client"
import { useState } from 'react';
import LiveAgentChat from '../screens/LiveAgentChat';
import JourneySimulator from '../screens/JourneySimulator';
import WhatIfSimulator from '../screens/WhatIfSimulator';
import BeforeAfter from '../screens/BeforeAfter';
import BiasAlert from '../screens/BiasAlert';
import AgentRunner from '../screens/AgentRunner';
import Dashboard from '../screens/Dashboard';
import FairnessMonitor from '../screens/FairnessMonitor';
import ExplainScreen from '../screens/ExplainScreen';
import CustomerPanel from '../screens/CustomerPanel';

import { useRouter } from "next/navigation";

const NAV = [
  {key:'chat',    label:'🧠 Agent Thinking',  wow:true},
  {key:'journey', label:'🎭 Journey',          wow:true},
  {key:'whatif',  label:'🔄 What If?',         wow:true},
  {key:'compare', label:'📊 Before vs After',  wow:true},
  {key:'bias',    label:'🚨 Bias Alert',       wow:true},
  {key:'agent',   label:'🤖 Agent Runner',     wow:false},
  {key:'dashboard',label:'📈 Dashboard',       wow:false},
  {key:'fairness',label:'⚖️ Fairness',         wow:false},
  {key:'explain', label:'🔍 Explainability',   wow:false},
  {key:'control', label:'🎛️ Customer',         wow:false},
];

export default function App() {
  const [screen, setScreen] = useState('chat');
   
  const router = useRouter();
  return (
    <div style={{fontFamily:"'Segoe UI',Arial,sans-serif",minHeight:'100vh',background:'#F1F5F9'}}>
      <nav style={{background:'linear-gradient(135deg,#0F172A,#1E3A8A)',padding:'0 14px',display:'flex',alignItems:'center',gap:'4px',boxShadow:'0 4px 20px rgba(0,0,0,0.4)',flexWrap:'wrap',minHeight:'58px'}}>
        <div style={{padding:'10px 14px 10px 0',borderRight:'1px solid rgba(255,255,255,0.15)',marginRight:'10px'}}>
          <div style={{color:'white',fontWeight:'800',fontSize:'17px'}}>🤖 TrustAI</div>
          <div style={{color:'rgba(255,255,255,0.4)',fontSize:'9px'}}>Ethical Marketing Agent</div>
        </div>
        {NAV.map(n=>(
          <button key={n.key} onClick={()=>setScreen(n.key)} style={{background:screen===n.key?'white':'transparent',color:screen===n.key?'#1E3A8A':'rgba(255,255,255,0.8)',border:screen===n.key?'none':'1px solid rgba(255,255,255,0.2)',padding:'6px 10px',borderRadius:'6px',cursor:'pointer',fontWeight:screen===n.key?'700':'500',fontSize:'12px',display:'flex',alignItems:'center',gap:'4px',transition:'all 0.15s'}}>
            {n.label}
            {n.wow&&<span style={{background:screen===n.key?'#EF4444':'#F59E0B',color:'white',fontSize:'8px',padding:'1px 4px',borderRadius:'3px',fontWeight:'800'}}>WOW</span>}
          </button>
        ))}
             <button
  onClick={() => router.push("/campaing-start")}
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#2563EB",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 4px 14px rgba(0,0,0,0.2)"
  }}
>
  🚀 Start Campaign
</button>
        <div style={{marginLeft:'auto',display:'flex',alignItems:'center',gap:'6px'}}>
          <div style={{width:'7px',height:'7px',background:'#22C55E',borderRadius:'50%'}}/>
          <span style={{color:'rgba(255,255,255,0.4)',fontSize:'11px'}}>Live</span>
        </div>
      </nav>
      {screen==='chat'&&<LiveAgentChat/>}
      {screen==='journey'&&<JourneySimulator/>}
      {screen==='whatif'&&<WhatIfSimulator/>}
      {screen==='compare'&&<BeforeAfter/>}
      {screen==='bias'&&<BiasAlert/>}
      {screen==='agent'&&<AgentRunner/>}
      {screen==='dashboard'&&<Dashboard setScreen={setScreen}/>}
      {screen==='fairness'&&<FairnessMonitor/>}
      {screen==='explain'&&<ExplainScreen/>}
      {screen==='control'&&<CustomerPanel/>}
 
    </div>
  );
}
