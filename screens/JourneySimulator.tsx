import { useState } from 'react';

const JOURNEYS = {
  1:{name:'Priya Sharma',icon:'👰',event:'Just Married 💍',product:'Family Health Insurance',channel:'WhatsApp',discount:'20% Off',steps:[
    {icon:'💍',title:'Life Event Detected',desc:'AI detects Priya got married 7 days ago',detail:'System analyzed activity pattern and detected marriage life event with 94% confidence',color:'#EC4899',time:'Day 0 — 09:00 AM'},
    {icon:'🤖',title:'Agent Activates',desc:'TrustAI agent starts processing Priya\'s profile',detail:'Agent analyzes: Age 28, Mumbai, WhatsApp user, best time Saturday 10 AM',color:'#3B82F6',time:'Day 0 — 09:01 AM'},
    {icon:'🎯',title:'Product Matched',desc:'Family Health Insurance recommended (89% confidence)',detail:'Life event "just married" → Family Health Insurance. Maternity coverage and dual-partner protection most relevant.',color:'#8B5CF6',time:'Day 0 — 09:02 AM'},
    {icon:'✍️',title:'Message Crafted',desc:'AI generates a warm, personalized WhatsApp message',detail:'"Congratulations on your wedding, Priya! 🎉💍 Our Family Health Insurance keeps both of you protected..."',color:'#10B981',time:'Day 0 — 09:02 AM'},
    {icon:'⚖️',title:'Fairness Checked',desc:'Bias check passed — Score: 94/100',detail:'Gender: FAIR ✅ | Region: FAIR ✅ | Age: FAIR ✅ | Pricing: FAIR ✅ — Campaign APPROVED',color:'#F59E0B',time:'Day 0 — 09:03 AM'},
    {icon:'👨‍💼',title:'Human Approves',desc:'Marketing manager reviews and approves campaign',detail:'Manager reviewed AI recommendation and approved within 45 seconds. Human oversight complete.',color:'#06B6D4',time:'Day 0 — 09:04 AM'},
    {icon:'📱',title:'Message Delivered',desc:'WhatsApp message sent Saturday 10:00 AM',detail:'Message delivered to Priya\'s WhatsApp. Notification appeared on her phone.',color:'#3B82F6',time:'Saturday — 10:00 AM'},
    {icon:'👆',title:'Priya Opens It',desc:'Priya reads the personalized message',detail:'Open rate: 52%. Priya read "Congratulations on your wedding!" — immediately felt relevant and personal.',color:'#EC4899',time:'Saturday — 10:02 AM'},
    {icon:'🔍',title:'Priya Clicks "Why This?"',desc:'Priya checks why she got this recommendation',detail:'Explainability: "You got married recently, Age 28 ideal for family planning, 89% similar profiles liked this"',color:'#8B5CF6',time:'Saturday — 10:03 AM'},
    {icon:'💳',title:'Priya Buys Insurance!',desc:'Priya purchases Family Health Plan',detail:'Conversion successful! Premium: ₹8,000/year. Priya felt the recommendation was genuinely helpful.',color:'#10B981',time:'Saturday — 10:18 AM'},
    {icon:'📊',title:'Dashboard Updates Live',desc:'Conversion rate: 7.9% → 8.0%',detail:'Campaign marked as successful. AI learns: marriage + WhatsApp + Saturday morning = high conversion pattern',color:'#F59E0B',time:'Saturday — 10:18 AM'},
  ]},
  2:{name:'Rahul Kumar',icon:'🧑',event:'Bought Car 🚗',product:'Comprehensive Car Insurance',channel:'Email',discount:'15% Off',steps:[
    {icon:'🚗',title:'Life Event Detected',desc:'AI detects Rahul bought a car 3 days ago',detail:'Transaction data pattern identified new vehicle purchase with 91% confidence',color:'#3B82F6',time:'Day 0 — 08:00 AM'},
    {icon:'🤖',title:'Agent Activates',desc:'High urgency — car owner needs insurance NOW',detail:'Agent flags as HIGH PRIORITY. New vehicles need immediate coverage. Time-sensitive opportunity.',color:'#EF4444',time:'Day 0 — 08:01 AM'},
    {icon:'🎯',title:'Product Matched',desc:'Comprehensive Car Insurance (92% confidence)',detail:'New vehicle in Delhi — high traffic risk area. Full coverage including own damage + third party + roadside essential.',color:'#8B5CF6',time:'Day 0 — 08:01 AM'},
    {icon:'✍️',title:'Message Crafted',desc:'Detailed email with key benefits highlighted',detail:'"Congrats on your new car, Rahul! 🚗 Complete protection from day one. 15% new vehicle discount!"',color:'#10B981',time:'Day 0 — 08:02 AM'},
    {icon:'⚖️',title:'Fairness Checked',desc:'Bias check passed — Score: 96/100',detail:'All demographic checks passed. Male customers receiving same quality offer as female customers.',color:'#F59E0B',time:'Day 0 — 08:03 AM'},
    {icon:'📧',title:'Email Delivered',desc:'Email sent Sunday 8:00 PM',detail:'Delivered to Rahul\'s inbox. Subject: "Your new car deserves the best protection 🚗"',color:'#3B82F6',time:'Sunday — 8:00 PM'},
    {icon:'👆',title:'Rahul Opens It',desc:'Rahul reads the car insurance offer',detail:'Open rate: 38%. Rahul saw his car mentioned specifically — felt relevant, not spam.',color:'#3B82F6',time:'Sunday — 8:07 PM'},
    {icon:'💳',title:'Rahul Buys Insurance!',desc:'Rahul purchases Comprehensive Car Insurance',detail:'Conversion! Premium: ₹12,000/year with 15% discount = ₹10,200. Fast decision — urgent need.',color:'#10B981',time:'Sunday — 8:21 PM'},
    {icon:'📊',title:'Dashboard Updates',desc:'Campaign marked successful, AI learns',detail:'Pattern confirmed: new car + Email + Sunday evening = strong conversion. Model updated.',color:'#F59E0B',time:'Sunday — 8:21 PM'},
  ]},
};

export default function JourneySimulator() {
  const [sel, setSel] = useState(null);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const sleep = ms => new Promise(r=>setTimeout(r,ms));

  const start = async (id) => {
    setSel(id); setStep(-1); setRunning(true); setDone(false);
    const journey = JOURNEYS[id];
    for(let i=0;i<journey.steps.length;i++){
      await sleep(1200);
      setStep(i);
    }
    setRunning(false); setDone(true);
  };

  const journey = JOURNEYS[sel];

  return (
    <div style={{padding:'24px',maxWidth:'1300px',margin:'0 auto'}}>
      <div style={{marginBottom:'20px'}}>
        <h2 style={{fontSize:'26px',fontWeight:'800',color:'#0F172A',margin:'0 0 4px'}}>🎭 Customer Journey Simulator</h2>
        <p style={{color:'#64748B',fontSize:'14px',margin:0}}>Watch the COMPLETE end-to-end journey — from life event detection all the way to purchase</p>
      </div>

      {/* Customer selector */}
      <div style={{display:'flex',gap:'12px',marginBottom:'24px',flexWrap:'wrap'}}>
        {Object.entries(JOURNEYS).map(([id,j])=>(
          <button key={id} onClick={()=>!running&&start(Number(id))} disabled={running} style={{display:'flex',alignItems:'center',gap:'10px',padding:'12px 20px',borderRadius:'10px',border:`2px solid ${sel==id?'#3B82F6':'#E2E8F0'}`,background:sel==id?'#EFF6FF':'white',cursor:running?'not-allowed':'pointer',boxShadow:'0 2px 6px rgba(0,0,0,0.06)',transition:'all 0.15s',opacity:running&&sel!=id?0.5:1}}>
            <span style={{fontSize:'26px'}}>{j.icon}</span>
            <div style={{textAlign:'left'}}>
              <div style={{fontWeight:'700',color:'#1E293B',fontSize:'14px'}}>{j.name}</div>
              <div style={{color:'#64748B',fontSize:'12px'}}>{j.event}</div>
            </div>
            {sel==id&&running&&<div style={{width:'8px',height:'8px',borderRadius:'50%',background:'#3B82F6',marginLeft:'6px'}}/>}
            {sel==id&&done&&<span style={{color:'#10B981',marginLeft:'6px',fontWeight:'700'}}>✓</span>}
          </button>
        ))}
        {!running&&<button onClick={()=>{setSel(null);setStep(-1);setDone(false);}} style={{padding:'12px 20px',borderRadius:'10px',border:'2px solid #E2E8F0',background:'white',cursor:'pointer',color:'#64748B',fontSize:'13px',fontWeight:'600'}}>🔄 Reset</button>}
      </div>

      {!sel&&(
        <div style={{background:'white',borderRadius:'16px',padding:'70px',textAlign:'center',boxShadow:'0 2px 8px rgba(0,0,0,0.07)',color:'#CBD5E1'}}>
          <div style={{fontSize:'60px',marginBottom:'14px'}}>🎭</div>
          <h3>Select a customer to watch their complete journey</h3>
          <p style={{fontSize:'14px'}}>From life event detection → AI analysis → personalized message → purchase!</p>
        </div>
      )}

      {journey&&(
        <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:'20px'}}>
          {/* Steps timeline */}
          <div style={{background:'white',borderRadius:'16px',padding:'24px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'20px'}}>
              <h3 style={{margin:0,color:'#1E293B',fontSize:'16px'}}>📍 Journey Timeline for {journey.name}</h3>
              <span style={{background:'#EFF6FF',color:'#1D4ED8',padding:'4px 10px',borderRadius:'20px',fontSize:'12px',fontWeight:'600'}}>
                {running?`Step ${step+1} of ${journey.steps.length}`:(done?'✅ Journey Complete!':'Ready')}
              </span>
            </div>

            <div style={{position:'relative'}}>
              {/* Vertical line */}
              <div style={{position:'absolute',left:'19px',top:'20px',bottom:'20px',width:'2px',background:'#E2E8F0'}}/>

              {journey.steps.map((s,i)=>{
                const active = i<=step;
                const current = i===step&&running;
                return (
                  <div key={i} style={{display:'flex',gap:'16px',marginBottom:'16px',opacity:active?1:0.3,transition:'opacity 0.4s',position:'relative'}}>
                    {/* Circle */}
                    <div style={{width:'38px',height:'38px',borderRadius:'50%',background:active?s.color:'#E2E8F0',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'18px',flexShrink:0,zIndex:1,boxShadow:current?`0 0 0 4px ${s.color}40`:'none',transition:'all 0.3s'}}>
                      {active?s.icon:'○'}
                    </div>
                    {/* Content */}
                    <div style={{flex:1,paddingTop:'4px'}}>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                        <div style={{fontWeight:'700',color:'#1E293B',fontSize:'14px'}}>{s.title}</div>
                        <span style={{color:'#94A3B8',fontSize:'11px',marginLeft:'8px',whiteSpace:'nowrap'}}>{s.time}</span>
                      </div>
                      <div style={{color:'#64748B',fontSize:'13px',marginTop:'2px'}}>{s.desc}</div>
                      {active&&(
                        <div style={{background:`${s.color}12`,border:`1px solid ${s.color}30`,borderRadius:'6px',padding:'8px 10px',marginTop:'6px',color:'#374151',fontSize:'12px',animation:'fadeIn 0.3s ease'}}>
                          {s.detail}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats panel */}
          <div style={{display:'flex',flexDirection:'column',gap:'14px'}}>
            {/* Customer card */}
            <div style={{background:'linear-gradient(135deg,#1E3A8A,#3B82F6)',borderRadius:'14px',padding:'20px',color:'white'}}>
              <div style={{fontSize:'36px',marginBottom:'8px'}}>{journey.icon}</div>
              <h3 style={{margin:'0 0 4px',fontSize:'18px'}}>{journey.name}</h3>
              <div style={{opacity:0.85,fontSize:'13px',marginBottom:'12px'}}>{journey.event}</div>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:'8px',padding:'10px'}}>
                <div style={{fontSize:'12px',opacity:0.7,marginBottom:'4px'}}>Recommended Product</div>
                <div style={{fontWeight:'700',fontSize:'14px'}}>{journey.product}</div>
                <div style={{color:'#93C5FD',fontSize:'12px',marginTop:'2px'}}>{journey.discount}</div>
              </div>
            </div>

            {/* Progress */}
            <div style={{background:'white',borderRadius:'14px',padding:'18px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)'}}>
              <div style={{fontSize:'12px',color:'#64748B',marginBottom:'8px',fontWeight:'600'}}>JOURNEY PROGRESS</div>
              <div style={{background:'#F1F5F9',borderRadius:'8px',height:'10px',overflow:'hidden',marginBottom:'8px'}}>
                <div style={{background:'linear-gradient(90deg,#3B82F6,#8B5CF6)',height:'100%',borderRadius:'8px',width:`${step<0?0:Math.round(((step+1)/journey.steps.length)*100)}%`,transition:'width 0.5s ease'}}/>
              </div>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:'12px',color:'#94A3B8'}}>
                <span>0%</span>
                <span style={{color:'#3B82F6',fontWeight:'700'}}>{step<0?0:Math.round(((step+1)/journey.steps.length)*100)}%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Outcome */}
            {done&&(
              <div style={{background:'linear-gradient(135deg,#065F46,#10B981)',borderRadius:'14px',padding:'20px',color:'white',animation:'fadeIn 0.5s ease'}}>
                <div style={{fontSize:'36px',marginBottom:'8px'}}>🎉</div>
                <div style={{fontWeight:'800',fontSize:'18px',marginBottom:'4px'}}>Purchase Made!</div>
                <div style={{opacity:0.85,fontSize:'13px',marginBottom:'12px'}}>{journey.name} bought {journey.product}</div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
                  {[['Open Rate','✅ Yes'],['Clicked','✅ Yes'],['Converted','✅ Yes'],['Satisfied','😊 Yes']].map(([k,v])=>(
                    <div key={k} style={{background:'rgba(255,255,255,0.15)',borderRadius:'6px',padding:'8px',textAlign:'center'}}>
                      <div style={{fontSize:'13px',fontWeight:'700'}}>{v}</div>
                      <div style={{fontSize:'10px',opacity:0.7}}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Channel */}
            <div style={{background:'white',borderRadius:'14px',padding:'16px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)'}}>
              <div style={{fontSize:'12px',color:'#64748B',marginBottom:'10px',fontWeight:'600'}}>DELIVERY DETAILS</div>
              {[['Channel',journey.channel],['Campaign Type','Personalized'],['Fairness Score','94/100 ✅'],['AI Steps','6 Tools Used']].map(([k,v])=>(
                <div key={k} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid #F8FAFC',fontSize:'13px'}}>
                  <span style={{color:'#94A3B8'}}>{k}</span>
                  <span style={{fontWeight:'600',color:'#1E293B'}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}`}</style>
    </div>
  );
}
