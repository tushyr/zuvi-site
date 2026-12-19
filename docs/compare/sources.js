(() => {
 const btn=document.createElement('button'),dlg=document.createElement('dialog')
 btn.id='references';btn.textContent='Sources';btn.setAttribute('aria-haspopup','dialog')
 document.querySelector('#toolbar').before(btn)
 dlg.id='bibliography';dlg.setAttribute('aria-labelledby','refsTitle')
 dlg.innerHTML='<div><h2 id="refsTitle">Comparison sources</h2><button autofocus>Close</button></div><article tabindex="0" aria-label="References"><p>Reviewed 17 December 2026. Features may vary by plan, device and region.</p></article>'
 const body=dlg.lastChild
 for(const [provider,list] of Object.entries({
 "Zuvi": [
  [
   "How it works",
   "/how-it-works/"
  ],
  [
   "Player features",
   "/features/"
  ]
 ],
 "Discord Go Live": [
  [
   "Go Live and Screen Share – Discord",
   "https://support.discord.com/hc/en-us/articles/360040816151-Go-Live-and-Screen-Share"
  ],
  [
   "Server Boosting FAQ – Discord",
   "https://support.discord.com/hc/en-us/articles/360028038352-Server-Boosting-FAQ"
  ],
  [
   "What are Nitro & Nitro Basic? – Discord",
   "https://support.discord.com/hc/en-us/articles/115000435108-What-are-Nitro-Nitro-Basic"
  ],
  [
   "How to Change Discord Color Themes and Customize Appearance Settings – Discord",
   "https://support.discord.com/hc/en-us/articles/207260127-How-to-Change-Discord-Color-Themes-and-Customize-Appearance-Settings"
  ],
  [
   "Text Channels & Text Chat In Voice Channels – Discord",
   "https://support.discord.com/hc/en-us/articles/4412085582359-Text-Channels-Text-Chat-In-Voice-Channels"
  ],
  [
   "Discord Voice and Video Troubleshooting Guide – Discord",
   "https://support.discord.com/hc/en-us/articles/360045138471-Discord-Voice-and-Video-Troubleshooting-Guide"
  ],
  [
   "How to Add Emojis on Discord – Discord",
   "https://support.discord.com/hc/en-us/articles/360041139231-Adding-Emojis-and-Reactions"
  ],
  [
   "Invites 101 – Discord",
   "https://support.discord.com/hc/en-us/articles/208866998-Invites-101"
  ],
  [
   "How do I upload images and GIFs? – Discord",
   "https://support.discord.com/hc/en-us/articles/211866427-How-do-I-upload-images-and-GIFs"
  ],
  [
   "Changing Online Status – Discord",
   "https://support.discord.com/hc/en-us/articles/227779547-Changing-Online-Status"
  ]
 ],
 "Teleparty": [
  [
   "Teleparty | Support",
   "https://www.teleparty.com/support"
  ],
  [
   "How to change the appearance of subtitles and closed captions   | Netflix Help Center",
   "https://help.netflix.com/en/node/100267"
  ],
  [
   "Teleparty Premium | The ultimate watch party experience",
   "https://www.teleparty.com/premium"
  ]
 ],
 "Syncplay": [
  [
   "What Syncplay is/does - Syncplay",
   "https://syncplay.pl/about/syncplay/"
  ],
  [
   "mpv.io",
   "https://mpv.io/manual/stable/"
  ],
  [
   "Using the client - Syncplay",
   "https://syncplay.pl/guide/client/"
  ],
  [
   "Installation - Syncplay",
   "https://syncplay.pl/guide/install/"
  ]
 ],
 "Rave": [
  [
   "Rave FAQs - Answers to Your Virtual Watch Party Questions",
   "https://rave.io/faq"
  ],
  [
   "Rave – Watch Party - Apps on Google Play",
   "https://play.google.com/store/apps/details?id=com.wemesh.android"
  ]
 ],
 "Kosmi": [
  [
   "Discord Alternative with Screen Share - Free, No Download | Kosmi",
   "https://kosmi.io/discord-alternative"
  ],
  [
   "Kosmi - Free Watch Party & Virtual Hangout Platform",
   "https://kosmi.io/"
  ],
  [
   "How to Install Rave on iOS & iPhone in 2025 (+ The Best Alternative)",
   "https://blog.kosmi.io/p/how-to-install-rave-on-ios-and-iphone"
  ],
  [
   "Teleparty Alternative - Watch Together, No Extension | Kosmi",
   "https://kosmi.io/teleparty-alternative"
  ]
 ],
 "Watch2Gether": [
  [
   "How to use Watch2Gether? - How to use Watch2Gether - Watch2Gether Community",
   "https://community.w2g.tv/t/how-to-use-watch2gether/736"
  ],
  [
   "Watch2Gether - Watch Videos together",
   "https://www.watch2gether.com/"
  ],
  [
   "FAQ: Can I play paid content on W2G? - Watch2Gether FAQ - Watch2Gether Community",
   "https://community.w2g.tv/t/faq-can-i-play-paid-content-on-w2g/149391"
  ]
 ]
})){
  const h=document.createElement('h3');h.textContent=provider;body.append(h)
  const groups=new Map()
  for(const [label,url] of list){
   let category='Official product information'
   if(/netflix|mpv\.io/.test(url))category='Third-party context'
   if(url.includes('kosmi.io/')&&!url.endsWith('.io/'))category='Competitor commentary by Kosmi'
   if(url.includes('play.google'))category='Provider listing'
   if(url.includes('community.w2g'))category='Community documentation'
   if(!groups.has(category))groups.set(category,[])
   groups.get(category).push([label,url])
  }
  for(const [title,items] of groups){
   const sub=document.createElement('strong');sub.textContent=title;body.append(sub)
   for(const [label,url]of items){
    const a=document.createElement('a');a.href=url;a.textContent=label;a.rel='noopener noreferrer';a.target='_blank';body.append(a)
   }
  }
 }
 document.body.append(dlg)
 btn.onclick=()=>{dlg.showModal();body.scrollTop=0}
 dlg.querySelector('button').onclick=()=>dlg.close()
 dlg.onclose=()=>btn.focus({preventScroll:true})
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
})()
