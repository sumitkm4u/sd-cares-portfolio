const projects = [
      { name: "Let's Dress Up", url: "https://letsdressup.com.au", cat: "shopify", label: "Shopify", desc: "Australian fashion & apparel D2C storefront." },
      { name: "Royal Threads CA", url: "https://royalthreadsca.com", cat: "shopify", label: "Shopify", desc: "Apparel & lifestyle e-commerce store." },
      { name: "Princess Living", url: "https://www.princessliving.co.nz", cat: "shopify", label: "Shopify", desc: "New Zealand home & lifestyle storefront." },
      { name: "Kritishaa", url: "https://kritishaa.in", cat: "shopify", label: "Shopify", desc: "Indian fashion & ethnic wear Shopify store." },
      { name: "Omaira", url: "https://www.omaira.in", cat: "shopify", label: "Shopify", desc: "Boutique D2C apparel & lifestyle brand." },
      { name: "House Lounge", url: "https://www.houselounge.in", cat: "shopify", label: "Shopify", desc: "Home decor & furniture e-commerce store.", live: false },
      { name: "Blume", url: "https://www.blume.com", cat: "shopify", label: "Shopify", desc: "Modern consumer D2C e-commerce experience." },
      { name: "Lowndes London", url: "https://www.lowndeslondon.com", cat: "shopify", label: "Shopify", desc: "Luxury fashion & accessories storefront." },
      { name: "In-N-Out Shop", url: "https://shop.in-n-out.com", cat: "shopify", label: "Shopify", desc: "High-volume brand merchandise store." },
      { name: "Vital Proteins", url: "https://www.vitalproteins.com/", cat: "shopify", label: "Shopify", desc: "Wellness & nutrition D2C Shopify storefront." },
      { name: "Kirrin Finch", url: "https://kirrinfinch.com", cat: "shopify", label: "Shopify", desc: "Apparel & custom tailoring e-commerce site." },

      { name: "Colors Queen", url: "https://colorsqueen.com/", cat: "wordpress", label: "WordPress", desc: "Cosmetics & beauty brand showcase website." },
      { name: "Pataka", url: "https://pataka.co.in", cat: "wordpress", label: "WordPress", desc: "Consumer brand & product catalog website." },
      { name: "Cyril John Mathew", url: "https://cyriljohnmathew.com", cat: "wordpress", label: "WordPress", desc: "Professional services website with biography, service content and appointment entry point." },
      { name: "Kerala Database Marketing", url: "http://keraladatabasemarketing.in", cat: "wordpress", label: "WordPress", desc: "B2B marketing & lead generation website.", live: false },
      { name: "Jalaram Ayurveda", url: "https://jalaramayurveda.com", cat: "wordpress", label: "WordPress", desc: "Ayurvedic product catalogue and online shopping website." },
      { name: "Megalift Logistics", url: "https://megaliftlogistics.com", cat: "wordpress", label: "WordPress", desc: "Freight & logistics corporate website." },
      { name: "SD Cares Enterprises", url: "https://sdcaresenterprises.com", cat: "wordpress", label: "WordPress", desc: "Agency services & corporate website.", live: false },
      { name: "FreshMetz", url: "https://freshmetz.co.in", cat: "wordpress", label: "WordPress", desc: "Food & fresh delivery business website.", live: false },

      { name: "GoProSms", url: "https://goprosms.in", cat: "custom", label: "Custom / SaaS", desc: "WhatsApp Business API, chatbot, OTP & CRM platform." },
      { name: "SD Cares CRM", url: "https://crm.sdcaresenterprises.com", cat: "custom", label: "Custom / SaaS", desc: "Custom CRM & sales pipeline management app.", live: false },
      { name: "Task AllIndiaNeeds", url: "http://task.allindianeeds.com", cat: "custom", label: "Custom / SaaS", desc: "Team task & operations management portal.", live: false },
      { name: "Classified GoProSms", url: "https://classified.goprosms.in", cat: "custom", label: "Custom / SaaS", desc: "Custom classifieds & business listings platform.", live: false },
      { name: "CRM Messenger", url: "http://crmmessenger.online", cat: "custom", label: "Custom / SaaS", desc: "Customer messaging & CRM engagement tool.", live: false },
      { name: "Verified Questions", url: "https://verifiedquestions.com", cat: "custom", label: "Custom / SaaS", desc: "Custom Q&A and exam preparation web platform.", live: false },

      { name: "Montay Comme Des Grands", url: "http://montay.comme-des-grands.com", cat: "prestashop", label: "PrestaShop", desc: "PrestaShop e-commerce storefront & catalog.", live: false },
      { name: "AyurvedMart", url: "https://ayurvedmart.com", cat: "prestashop", label: "PrestaShop", desc: "Ayurvedic online marketplace on PrestaShop." },

      { name: "Expert Coaching Classes", url: "https://expertcoachingclasses.com", cat: "edu", label: "Educational", desc: "Coaching institute website & student inquiry portal.", live: false },
      { name: "Verified Questions (Edu)", url: "https://verifiedquestions.com", cat: "edu", label: "Educational", desc: "Verified practice questions & study portal.", live: false }
    ];

    const activeProjects=projects.filter(p=>p.live!==false);
    const grid = document.getElementById("projectGrid");
    const searchInput = document.getElementById("searchInput");
    let activeFilter = "all";

    const tagClass = {
      shopify: "tag-shopify",
      wordpress: "tag-wordpress",
      prestashop: "tag-prestashop",
      custom: "tag-custom",
      edu: "tag-edu"
    };

    function getDomain(url) {
      return url.replace(/^https?:\/\//, "").split("/")[0];
    }

    function render() {
      const q = searchInput.value.trim().toLowerCase();
      const list = activeProjects.filter(p => {
        const matchesCat = activeFilter === "all" || p.cat === activeFilter;
        const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.url.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });

      document.getElementById("resultCount").textContent = `Showing ${list.length} of ${activeProjects.length} available projects`;
      document.getElementById("clearSearch").disabled = !searchInput.value;
      if (!list.length) {
        grid.innerHTML = `<p style="color:var(--ink-soft);grid-column:1/-1;">No matching projects found.</p>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const domain = getDomain(p.url);
        const initials = p.name.slice(0, 2).toUpperCase();
        return `
          <article class="card">
            <div>
              <div class="card-head">
                <div class="site-id">
                  <div class="favicon">
                    <img src="https://www.google.com/s2/favicons?domain=${domain}&sz=64" alt="" width="64" height="64" loading="lazy" decoding="async" onerror="this.style.display='none';this.parentElement.textContent='${initials}';" />
                  </div>
                  <h3>${p.name}</h3>
                </div>
                <span class="tag ${tagClass[p.cat]}">${p.label}</span>
              </div>
              <p>${p.desc}</p>
            </div>
            <div class="card-actions">
              <button class="project-detail" type="button" data-project="${projects.indexOf(p)}" aria-label="View ${p.name} project details">Details</button>
              <a class="card-link" aria-label="Visit ${p.name} website" href="${p.url}" target="_blank" rel="noopener">
                <span class="url">${domain}</span><span>Visit ↗</span>
              </a>
            </div>
          </article>
        `;
      }).join("");
    }

    function quickFilter(cat) {
      activeFilter = cat;
      document.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.filter === cat);
        b.setAttribute("aria-pressed", String(b.dataset.filter === cat));
      });
      render();
    }

    async function copyEmail(event) {
      const btn = event?.currentTarget || document.getElementById("copyEmailBtn");
      if (!btn) return;
      const old = "Copy Email";
      try { await navigator.clipboard.writeText("support@goprosms.in"); btn.textContent = "Copied!"; }
      catch { btn.textContent = "Email: support@goprosms.in"; }
      setTimeout(() => { btn.textContent = old; }, 1800);
    }

    document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);

    document.getElementById("filters").addEventListener("click", (e) => {
      if (!e.target.matches(".filter-btn")) return;
      quickFilter(e.target.dataset.filter);
    });

    searchInput.addEventListener("input", render);
    document.getElementById("clearSearch").addEventListener("click", () => { searchInput.value = ""; render(); searchInput.focus(); });
    const menuToggle = document.getElementById("menuToggle");
    const primaryNav = document.getElementById("primaryNav");
    function closeMenu() { primaryNav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); }
    menuToggle.addEventListener("click", () => { const open = primaryNav.classList.toggle("is-open"); menuToggle.setAttribute("aria-expanded", String(open)); });
    primaryNav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("click", e => { if (!primaryNav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && primaryNav.classList.contains("is-open")) { closeMenu(); menuToggle.focus(); } });
    const dialog = document.getElementById("projectDialog");
    grid.addEventListener("click", e => {
      const button = e.target.closest("button[data-project]");
      if (!button) return;
      const p = projects[Number(button.dataset.project)];
      if (!p || p.live===false) return;
      document.getElementById("projectTitle").textContent = p.name;
      document.getElementById("projectTag").textContent = p.label;
      document.getElementById("projectDescription").textContent = p.desc;
      document.getElementById("projectUrl").textContent = getDomain(p.url);
      document.getElementById("projectVisit").href = p.url;
      document.getElementById("projectInquiry").href="#projectStarter";document.getElementById("projectInquiry").dataset.relatedProject=String(projects.indexOf(p));
      dialog.showModal();
    });
    document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
    document.getElementById("projectInquiry").addEventListener("click",()=>{const p=projects[Number(document.getElementById("projectInquiry").dataset.relatedProject)];if(p){selectBrief(p.cat==="shopify"||p.cat==="prestashop"||p.name==="Jalaram Ayurveda"?"commerce":p.cat==="custom"?"software":"website","Launch something new");if(!briefNotes.value.trim())briefNotes.value="Interested in a project similar to "+p.name+".";updateBrief();}dialog.close();});

    dialog.addEventListener("click", e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
    const briefData = {
      website: { number: '01',label:'Business website',scope:'Responsive design · Content management · Lead capture',category:'wordpress' },
      commerce: { number:'02',label:'E-commerce store',scope:'Product catalogue · Shopping experience · Payment integration',category:'shopify' },
      software: { number:'03',label:'Custom software / CRM',scope:'Business workflows · User roles · Data and integrations',category:'custom' },
      automation: { number:'04',label:'Business automation',scope:'Workflow mapping · Messaging · API and CRM integrations',category:'custom' }
    };
    let briefService = 'website';
    let briefGoal = 'Launch something new';
    const heroIntentMap={
      new:{service:'website',goal:'Launch something new',feedback:'New website selected · choose your scope on the project builder.'},
      redesign:{service:'website',goal:'Improve an existing system',feedback:'Redesign selected · your starting scope now includes a site audit.'},
      automation:{service:'automation',goal:'Launch something new',feedback:'Automation selected · your starting scope now covers workflow mapping.'}
    };
    const upgradeScopes={website:'Website audit · UI/UX redesign · Content and URL migration',commerce:'Store audit · Theme improvements · Product and checkout UX',software:'Existing workflow review · Feature upgrades · API integration',automation:'Workflow audit · Integration fixes · Process improvements'};
    const supportScopes={website:'Website maintenance · Content updates · Scoped issue fixes',commerce:'Store maintenance · Theme support · Scoped issue fixes',software:'Application support · Bug fixes · Scoped enhancements',automation:'Workflow support · Monitoring requirements · Scoped improvements'};
    function relevantBriefScope(){return briefGoal==='Improve an existing system'?(upgradeScopes[briefService]||briefData[briefService].scope):briefGoal==='Get ongoing technical support'?(supportScopes[briefService]||briefData[briefService].scope):briefData[briefService].scope;}

    const briefNotes=document.getElementById('briefNotes'),briefUrl=document.getElementById('briefUrl'),briefBudget=document.getElementById('briefBudget'),briefTiming=document.getElementById('briefTiming'),briefEmail=document.getElementById('briefEmail'),briefWhatsApp=document.getElementById('briefWhatsApp'),briefFeedback=document.getElementById('briefFeedback');
    let briefMode='project';
    const whatsappBase='https://wa.me/917827788903?text=';
    function buildBrief(){
      const data=briefData[briefService],url=briefUrl.value.trim(),notes=briefNotes.value.trim(),budget=briefBudget.value,timing=briefTiming.value;
      if(briefMode==='review'){return 'Hello SD Cares Enterprises,\n\nI would like a free 3-point website review.\n'+(url?'Current website: '+url+'\n':'')+(notes?'Main concern: '+notes+'\n':'')+'\nPlease review mobile experience, enquiry journey and search foundations. Thank you.';}
      return 'Hello SD Cares Enterprises,\n\nI would like to discuss a project.\nService: '+data.label+'\nGoal: '+briefGoal+'\nPotential scope: '+relevantBriefScope()+(url?'\nCurrent website: '+url:'')+(budget?'\nBudget: '+budget:'')+(timing?'\nTarget timeline: '+timing:'')+(notes?'\nRequirements: '+notes:'')+'\n\nPlease share next steps and a tailored quotation. Thank you.';
    }
    function updateBrief(){
      const review=briefMode==='review',data=briefData[briefService];
      document.getElementById('briefIndex').innerHTML=review?'3<span>POINT</span>':data.number+'<span>/04</span>';
      document.getElementById('briefTitle').textContent=review?'Request your free review':'Tell us about your project';
      document.getElementById('briefIntroTitle').textContent=review?'Find out what your website needs.':'Get a tailored project quote.';
      document.getElementById('briefIntroText').textContent=review?'Send your public site and any concern to our team for a free 3-point review. No payment or account access is needed.':'Choose your service, share a few details and send the brief directly to our development team. We will discuss scope, timing and costs before you decide to proceed.';
      document.getElementById('briefGuide1').textContent=review?'Share the public website URL.':'Choose a service and goal.';
      document.getElementById('briefGuide2').textContent=review?'Tell us what you are concerned about, if known.':'Add your website, budget and target timing if known.';
      document.getElementById('briefGuide3').textContent=review?'Open your editable request in WhatsApp or email.':'Continue on WhatsApp or email. You can edit your message before sending.';
      document.getElementById('briefServiceField').hidden=review;document.getElementById('briefGoalField').hidden=review;
      document.getElementById('briefBudgetField').hidden=review;document.getElementById('briefTimingField').hidden=review;
      document.getElementById('briefScope').textContent=review?'Mobile experience · Enquiry journey · Search foundations':relevantBriefScope();
      document.getElementById('briefUrlLabel').textContent=review?'Current public website (required)':'Current website (optional)';
      document.getElementById('briefNotesLabel').textContent=review?'What concerns you most? (optional)':'What should we help with? (optional)';
      briefUrl.required=review;briefNotes.placeholder=review?'e.g. mobile navigation or enquiry flow':'Pages, features, problems or goals';if(briefFeedback.textContent.startsWith('Add your public website URL')||briefFeedback.textContent.startsWith('Please enter a valid public website'))briefFeedback.textContent='Your message is editable before you send it.';
      document.getElementById('modeProject').setAttribute('aria-pressed',String(!review));document.getElementById('modeReview').setAttribute('aria-pressed',String(review));
      briefEmail.href='mailto:support@goprosms.in?subject='+encodeURIComponent(review?'Free 3-point website review':'Project enquiry – '+data.label)+'&body='+encodeURIComponent(buildBrief());
      briefWhatsApp.href=whatsappBase+encodeURIComponent(buildBrief());
      document.querySelectorAll('[data-quick-chat]').forEach(a=>a.href=whatsappBase+encodeURIComponent('Hello SD Cares Enterprises, I would like to discuss a '+data.label.toLowerCase()+' project.'));
      document.querySelectorAll('[data-service]').forEach(btn=>{const on=btn.dataset.service===briefService;btn.classList.toggle('is-selected',on);btn.setAttribute('aria-pressed',String(on));});
      document.querySelectorAll('[data-goal]').forEach(btn=>{const on=btn.dataset.goal===briefGoal;btn.classList.toggle('is-selected',on);btn.setAttribute('aria-pressed',String(on));});
    }
    function setBriefMode(mode){briefMode=mode;if(mode==='review'){briefService='website';briefGoal='Improve an existing system';}updateBrief();briefFeedback.textContent='Your message is editable before you send it.';}
    function selectBrief(service,goal){if(briefData[service])briefService=service;if(goal)briefGoal=goal;briefMode='project';updateBrief();}
    function validateBrief(event){const value=briefUrl.value.trim();if(briefMode==='review'&&!value){event.preventDefault();briefFeedback.textContent='Add your public website URL before requesting a review.';briefUrl.focus();return false;}if(value){try{const u=new URL(value.includes('://')?value:'https://'+value);if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.'))throw Error('Invalid URL');}catch{event.preventDefault();briefFeedback.textContent='Please enter a valid public website address (for example https://yourbusiness.com).';briefUrl.focus();return false;}}return true;}
    briefWhatsApp.addEventListener('click',validateBrief);briefEmail.addEventListener('click',validateBrief);
    document.getElementById('modeProject').addEventListener('click',()=>setBriefMode('project'));document.getElementById('modeReview').addEventListener('click',()=>setBriefMode('review'));
    document.querySelectorAll('[data-project-mode]').forEach(a=>a.addEventListener('click',()=>setBriefMode('project')));
    document.querySelectorAll('[data-free-review]').forEach(a=>a.addEventListener('click',()=>{setBriefMode('review');}));
    document.querySelectorAll('[data-brief-service]').forEach(a=>a.addEventListener('click',()=>{selectBrief(a.dataset.briefService,a.dataset.briefGoal);}));
    document.getElementById('serviceOptions').addEventListener('click',e=>{const btn=e.target.closest('[data-service]');if(btn&&briefData[btn.dataset.service]){selectBrief(btn.dataset.service,briefGoal);document.getElementById('heroIntentFeedback').textContent='Project brief updated.';}});
    document.getElementById('goalOptions').addEventListener('click',e=>{const btn=e.target.closest('[data-goal]');if(btn){selectBrief(briefService,btn.dataset.goal);document.getElementById('heroIntentFeedback').textContent='Project brief updated.';}});
    document.getElementById('heroIntents').addEventListener('click',e=>{
      const btn=e.target.closest('[data-hero-intent]');const intent=btn&&heroIntentMap[btn.dataset.heroIntent];if(!intent)return;
      selectBrief(intent.service,intent.goal);document.querySelectorAll('[data-hero-intent]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===btn)));
      document.querySelectorAll('[data-demo-pane]').forEach(pane=>pane.hidden=pane.dataset.demoPane!==btn.dataset.heroIntent);
      document.getElementById('demoCounter').textContent=({new:'01',redesign:'02',automation:'03'}[btn.dataset.heroIntent]||'01')+' / 03';
      document.getElementById('heroIntentFeedback').textContent='Project brief updated. Example preview.';
      const panel=document.getElementById('projectStarter');panel.classList.remove('brief-update');void panel.offsetWidth;panel.classList.add('brief-update');
    });
    const spotlightData={
      megalift:{num:'01',title:'Megalift Logistics',domain:'megaliftlogistics.com',href:'https://megaliftlogistics.com/',img:'./work-megalift.jpg',category:'Corporate website',description:'Freight services, company information and quotation enquiries.',service:'website'},
      jalaram:{num:'02',title:'Jalaram Ayurveda',domain:'jalaramayurveda.com',href:'https://jalaramayurveda.com/',img:'./work-jalaram.jpg',category:'E-commerce website',description:'Product search, categories, brands and shopping cart.',service:'commerce'},
      cyril:{num:'03',title:'Cyril John Mathew',domain:'cyriljohnmathew.com',href:'https://cyriljohnmathew.com/',img:'./work-cyril.jpg',category:'Professional services website',description:'Service information, biography and online appointment entry point.',service:'website'},
      goprosms:{num:'04',title:'GoProSMS',domain:'goprosms.in',href:'https://goprosms.in/',img:'./work-goprosms.jpg',category:'Our own software product',description:'Shared inbox, customer messaging, CRM and supported automations.',service:'automation'}
    };
    document.querySelectorAll('[data-spotlight]').forEach(tab=>tab.addEventListener('click',()=>{
      const d=spotlightData[tab.dataset.spotlight];if(!d)return;
      document.querySelectorAll('[data-spotlight]').forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
      document.getElementById('spotlightTitle').textContent=d.title;document.getElementById('spotlightDomain').textContent=d.domain;
      document.getElementById('spotlightCounter').innerHTML=d.num+' <small>/ 04</small>';
      const preview=document.getElementById('spotlightImage'),visit=document.getElementById('spotlightVisit'),inquiry=document.getElementById('spotlightInquiry');
      preview.src=d.img;preview.alt=d.title+' public website preview';visit.href=d.href;visit.setAttribute('aria-label','Open '+d.title+' live website');
      document.getElementById('spotlightCategory').textContent=d.category;document.getElementById('spotlightDescription').textContent=d.description;inquiry.dataset.briefService=d.service;
      const frame=preview.closest('.spotlight-frame');frame.classList.remove('switching');void frame.offsetWidth;frame.classList.add('switching');
    }));
    document.querySelector('.redesign-controls').addEventListener('click',e=>{
      const toggle=e.target.closest('[data-redesign-view]');if(!toggle)return;
      document.querySelectorAll('[data-redesign-view]').forEach(button=>button.setAttribute('aria-pressed',String(button===toggle)));
      document.querySelectorAll('[data-redesign-pane]').forEach(pane=>pane.hidden=pane.dataset.redesignPane!==toggle.dataset.redesignView);
    });
    // Motion is decorative only; it does not auto-change the selected service or brief.
    (() => {
      const hero=document.getElementById('start'), toggle=document.getElementById('heroMotionToggle');
      const reduce=matchMedia('(prefers-reduced-motion: reduce)');
      const fine=matchMedia('(pointer:fine)');
      let paused=false, frame=0, nextX=72, nextY=35;
      function pauseMotion(on){
        paused=on;hero.classList.toggle('motion-paused',on);
        toggle.setAttribute('aria-pressed',String(on));
        toggle.setAttribute('aria-label',on?'Play hero animation':'Pause hero animation');
        toggle.querySelector('span').textContent=on?'Play motion':'Pause motion';
        if(on){hero.style.setProperty('--hero-x','72%');hero.style.setProperty('--hero-y','35%');hero.style.setProperty('--tilt-x','0px');hero.style.setProperty('--tilt-y','0px');}
      }
      toggle.addEventListener('click',()=>pauseMotion(!paused));
      if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>hero.classList.toggle('motion-offscreen',!entry.isIntersecting),{threshold:0}).observe(hero);}
      hero.addEventListener('pointermove',e=>{
        if(paused||reduce.matches||!fine.matches||e.pointerType!=='mouse')return;
        const rect=hero.getBoundingClientRect();nextX=Math.max(0,Math.min(100,(e.clientX-rect.left)/rect.width*100));nextY=Math.max(0,Math.min(100,(e.clientY-rect.top)/rect.height*100));
        if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(paused||reduce.matches)return;hero.style.setProperty('--hero-x',nextX+'%');hero.style.setProperty('--hero-y',nextY+'%');hero.style.setProperty('--tilt-x',(nextX-50)*.28+'px');hero.style.setProperty('--tilt-y',(nextY-50)*.22+'px');});
      },{passive:true});
      hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--hero-x','72%');hero.style.setProperty('--hero-y','35%');hero.style.setProperty('--tilt-x','0px');hero.style.setProperty('--tilt-y','0px');});
    })();
    [briefNotes,briefUrl,briefBudget,briefTiming].forEach(el=>{el.addEventListener('input',updateBrief);el.addEventListener('change',updateBrief);});
    document.getElementById('briefPortfolio').addEventListener('click',()=>{searchInput.value='';quickFilter(briefData[briefService].category);});
    document.getElementById('briefCopy').addEventListener('click',async(e)=>{if(!validateBrief(e))return;try{await navigator.clipboard.writeText(buildBrief());briefFeedback.textContent='Brief copied. You can paste it into an email or message.';}catch{briefFeedback.textContent='Copy unavailable. You can use WhatsApp or email instead.';}});
    updateBrief();
    const progressFill = document.getElementById('pageProgress');
    function pageProgressUpdate(){const available=document.documentElement.scrollHeight-window.innerHeight;const percentage=available>0?Math.max(0,Math.min(100,window.scrollY/available*100)):0;progressFill.style.width=percentage.toFixed(2)+'%';}
    window.addEventListener('scroll',pageProgressUpdate,{passive:true});window.addEventListener('resize',pageProgressUpdate,{passive:true});window.addEventListener('load',pageProgressUpdate);pageProgressUpdate();
    const whyData={
      experience:{stat:'6+',unit:'YEARS',eyebrow:'ESTABLISHED 2020',title:'Experience that spans real software projects.',text:'From business websites and online stores to CRM platforms and automation, our work spans different needs and technologies. Explore the projects and decide what matters for yours.',href:'#portfolio',link:'Explore our work ↗'},
      team:{stat:'3–5',unit:'STAFF',eyebrow:'A SMALL DEVELOPMENT TEAM',title:'A team that stays close to your project.',text:'Our development team has 3–5 staff. We work directly with the business to define requirements, assign the right roles and coordinate implementation based on the agreed scope.',href:'#projectStarter',link:'Share your brief ↗'},
      engineering:{stat:'+',unit:'CONNECTED SYSTEMS',eyebrow:'WEB · COMMERCE · SOFTWARE',title:'Design and engineering should work together.',text:'We can scope responsive interfaces, content management, e-commerce, custom software and business integrations around the needs of your project. Choose the service or combination that fits.',href:'#services',link:'See what we build ↗'},
      scope:{stat:'01',unit:'CLEAR BRIEF',eyebrow:'SCOPE BEFORE DEVELOPMENT',title:'Know what you are paying for.',text:'A clear brief helps us agree deliverables, timeline, project costs and the support plan before development starts. Additional work is discussed and scoped, rather than assumed.',href:'#projectStarter',link:'Build a project brief ↗'}
    };
    const whyButtons=Array.from(document.querySelectorAll('[data-why]'));
    function openWhy(key,focus=false){const data=whyData[key];if(!data)return;whyButtons.forEach(btn=>{const selected=btn.dataset.why===key;btn.classList.toggle('active',selected);btn.setAttribute('aria-selected',String(selected));btn.tabIndex=selected?0:-1;if(selected&&focus)btn.focus();});document.getElementById('whyPanel').setAttribute('aria-labelledby','why-tab-'+key);const stat=document.getElementById('whyStat');stat.textContent=data.stat;const unit=document.createElement('span');unit.textContent=data.unit;stat.appendChild(unit);document.getElementById('whyEyebrow').textContent=data.eyebrow;document.getElementById('whyTitle').textContent=data.title;document.getElementById('whyText').textContent=data.text;const link=document.getElementById('whyLink');link.href=data.href;link.textContent=data.link;pageProgressUpdate();}
    document.getElementById('whyTabs').addEventListener('click',e=>{const btn=e.target.closest('[data-why]');if(btn)openWhy(btn.dataset.why);});document.getElementById('whyTabs').addEventListener('keydown',e=>{const current=whyButtons.indexOf(document.activeElement);if(current<0)return;let next=current;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(current+1)%whyButtons.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(current+whyButtons.length-1)%whyButtons.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=whyButtons.length-1;else return;e.preventDefault();openWhy(whyButtons[next].dataset.why,true);});
    const stageData={discover:['Discover','We start by understanding your business, users, existing systems, preferred features and project constraints.'],design:['Design','We define the page structure, workflows and visual direction so you can review the experience before development.'],develop:['Develop','We build the agreed features, connect selected integrations and prepare the website or application for testing.'],deliver:['Deliver','We verify the agreed scope, prepare launch and handover, and discuss ongoing maintenance or support.']};
    document.querySelector('.project-process').addEventListener('click',e=>{const btn=e.target.closest('[data-stage]');if(!btn||!stageData[btn.dataset.stage])return;document.querySelectorAll('[data-stage]').forEach(el=>{const on=el===btn;el.classList.toggle('selected-stage',on);el.setAttribute('aria-pressed',String(on));});const detail=document.getElementById('processDetail');const title=document.createElement('strong');title.textContent=stageData[btn.dataset.stage][0]+': ';detail.replaceChildren(title,document.createTextNode(stageData[btn.dataset.stage][1]));});
    const gpsScenarios={
      shop:['WhatsApp · Product enquiry','Hi! Is the blue jacket available in medium?','Yes! I can share size details and the product link.','Keep the enquiry and reply history together, then follow up with permission.','For stores: reply to product questions, keep order enquiries organized, and plan social posts.'],
      service:['Instagram · Service enquiry','Do you have an appointment available this Saturday?','I can check our schedule. What time works for you?','Confirm the booking manually. Keep a record of the conversation.','For local services: manage appointment questions and customer enquiries without switching between supported channels.'],
      agency:['WhatsApp · Project enquiry','We need a new website. Can we get a quotation?','Absolutely. Please share your requirements and target launch date.','Record the project requirements and keep the next follow-up in context.','For agencies: keep inbound enquiries in one place, learn what the buyer needs and reply with a tailored proposal.']
    };
    document.querySelector('.gps-choices').addEventListener('click',e=>{
      const choice=e.target.closest('[data-gps]');if(!choice)return;
      const data=gpsScenarios[choice.dataset.gps];if(!data)return;
      document.querySelectorAll('[data-gps]').forEach(btn=>btn.setAttribute('aria-pressed',String(choice===btn)));
      ['gpsChannel','gpsIncoming','gpsReply','gpsNext','gpsBenefit'].forEach((id,i)=>document.getElementById(id).textContent=data[i]+(i===4?' This is an illustration only; no messages are sent.':''));
      const example=document.getElementById('gpsExample');example.classList.remove('refresh');void example.offsetWidth;example.classList.add('refresh');
      pageProgressUpdate();
    });
    const policyTitles={privacy:'Privacy Policy',terms:'Terms of Service',refund:'Cancellation & Refund Policy',delivery:'Delivery & Support Policy',cookies:'Cookies & Third-party Notice'};
    const policyDialog=document.getElementById('policyDialog');let policyTrigger=null;
    document.querySelectorAll('[data-policy]').forEach(button=>button.addEventListener('click',()=>{
      const key=button.dataset.policy;const template=document.getElementById('policy-'+key);
      if(!template||!policyTitles[key])return;policyTrigger=button;
      document.getElementById('policyTitle').textContent=policyTitles[key];
      document.getElementById('policyContent').replaceChildren(template.content.cloneNode(true));
      if(!policyDialog.open)policyDialog.showModal();policyDialog.scrollTop=0;
      document.getElementById('policyClose').focus();
    }));
    document.getElementById('policyClose').addEventListener('click',()=>policyDialog.close());
    document.getElementById('policyDone').addEventListener('click',()=>policyDialog.close());
    policyDialog.addEventListener('click',event=>{if(event.target===policyDialog){const r=policyDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)policyDialog.close();}});
    policyDialog.addEventListener('close',()=>{if(policyTrigger){policyTrigger.focus({preventScroll:true});policyTrigger=null;}});
    const paymentDialog=document.getElementById('paymentDialog');let paymentTrigger=null;
    document.querySelectorAll('[data-open-payment]').forEach(button=>button.addEventListener('click',()=>{
      paymentTrigger=button;if(!paymentDialog.open)paymentDialog.showModal();
      paymentDialog.scrollTop=0;document.getElementById('paymentClose').focus();
    }));
    document.getElementById('paymentClose').addEventListener('click',()=>paymentDialog.close());
    document.getElementById('paymentDone').addEventListener('click',()=>paymentDialog.close());
    paymentDialog.addEventListener('click',event=>{if(event.target===paymentDialog){const r=paymentDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)paymentDialog.close();}});
    paymentDialog.addEventListener('close',()=>{if(paymentTrigger){paymentTrigger.focus({preventScroll:true});paymentTrigger=null;}});
    const robot=document.getElementById('robotBuddy');
    const robotPupils=Array.from(robot.querySelectorAll('.robot-pupil'));
    const robotMouth=document.getElementById('robotMouth');
    const robotSpeech=robot.querySelector('.robot-speech');
    const mascotToggle=document.getElementById('mascotToggle');
    const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchPreference=window.matchMedia('(pointer: coarse)');
    const robotFaces={
      ready:['M31 36 Q36 40 41 36',''],
      curious:['M32 36 Q36 39 40 36',''],
      slow:['M32 37 Q36 35 40 37','Taking it easy…'],
      sleep:['M33 36 Q36 34 39 36 Q36 39 33 36','Zzz…'],
      excited:['M34 34 Q39 34 39 37 Q39 40 34 38 Z',''],
      happy:['M31 35 Q36 41 41 35','Nice choice!']
    };
    let robotEnabled=true,robotFrame=0,robotTimer=0,robotSleepTimer=0,robotBlinkTimer=0,robotBlinkEnd=0,moodUntil=0;
    const robotClamp=(n,min,max)=>Math.min(Math.max(n,min),Math.max(min,max));
    const dockX=()=>Math.max(8,window.innerWidth-88),dockY=()=>Math.max(84,window.innerHeight-92);
    let robotX=dockX(),robotY=dockY(),targetX=robotX,targetY=robotY;
    let cursorX=null,cursorY=null,lastPointerTime=0,robotSpeed=0,slowSince=0,gazeX=0,gazeY=0;
    let robotMood='ready',message='';
    function canMoveRobot(){return robotEnabled&&!motionPreference.matches&&!touchPreference.matches&&!document.hidden&&!document.getElementById('policyDialog').open&&!document.getElementById('paymentDialog').open;}
    function setRobotMood(mood,words=robotFaces[mood][1]){
      if(robotMood!==mood){robotMood=mood;robot.dataset.mood=mood;robotMouth.setAttribute('d',robotFaces[mood][0]);robot.classList.remove('blinking');}
      if(message!==words){message=words;robotSpeech.textContent=words;}
      robot.classList.toggle('show-message',Boolean(words));
    }
    function paintRobot(){
      robot.style.transform='translate3d('+robotX.toFixed(1)+'px,'+robotY.toFixed(1)+'px,0)';
      robot.classList.toggle('bubble-right',robotX<150);
      const awake=cursorX!==null&&!robot.classList.contains('docked')&&robotMood!=='sleep'&&!motionPreference.matches;
      const dx=awake?cursorX-(robotX+32):0,dy=awake?cursorY-(robotY+25):0;
      const distance=Math.hypot(dx,dy);const strength=Math.min(1,distance/21);
      const gx=distance?dx/distance*2.35*strength:0,gy=distance?dy/distance*2.75*strength:0;
      gazeX+=(gx-gazeX)*.42;gazeY+=(gy-gazeY)*.42;
      robotPupils.forEach(pupil=>{pupil.style.transform='translate('+gazeX.toFixed(2)+'px,'+gazeY.toFixed(2)+'px)';});
      return Math.abs(gx-gazeX)+Math.abs(gy-gazeY);
    }
    function animateRobot(){
      robotFrame=0;if(!canMoveRobot())return;
      const ease=robotMood==='slow'?.073:robotMood==='excited'?.23:.15;
      robotX+=(targetX-robotX)*ease;robotY+=(targetY-robotY)*ease;
      const gazeDelta=paintRobot();
      if(Math.abs(targetX-robotX)+Math.abs(targetY-robotY)>.4||gazeDelta>.05)robotFrame=requestAnimationFrame(animateRobot);
    }
    function queueRobot(){if(canMoveRobot()&&!robotFrame)robotFrame=requestAnimationFrame(animateRobot);}
    function clearRobotTimers(){clearTimeout(robotTimer);clearTimeout(robotSleepTimer);clearTimeout(robotBlinkTimer);clearTimeout(robotBlinkEnd);robot.classList.remove('blinking');}
    function scheduleBlink(){
      clearTimeout(robotBlinkTimer);if(!canMoveRobot())return;
      robotBlinkTimer=setTimeout(()=>{if(!canMoveRobot())return;if(robotMood!=='sleep'){robot.classList.add('blinking');robotBlinkEnd=setTimeout(()=>robot.classList.remove('blinking'),140);}scheduleBlink();},2400+Math.random()*2400);
    }
    function dockRobot(sleepy=false){
      clearTimeout(robotTimer);clearTimeout(robotSleepTimer);
      cursorX=null;cursorY=null;lastPointerTime=0;robotSpeed=0;slowSince=0;moodUntil=0;
      targetX=dockX();targetY=dockY();robot.classList.add('docked');
      setRobotMood(sleepy?'slow':'ready');
      if(!canMoveRobot()){robotX=targetX;robotY=targetY;gazeX=gazeY=0;paintRobot();return;}
      queueRobot();
      robotSleepTimer=setTimeout(()=>{if(canMoveRobot()&&robot.classList.contains('docked')){setRobotMood('sleep');queueRobot();}},sleepy?3000:5000);
    }
    function handleRobotMovement(e){
      if(!canMoveRobot()||e.pointerType==='touch')return;
      if(e.target instanceof Element && e.target.closest('#projectStarter,.mobile-enquiry,.showcase-links,.offer-card')){if(!robot.classList.contains('docked'))dockRobot(false);return;}
      const now=performance.now(); const elapsed=lastPointerTime?now-lastPointerTime:Infinity;
      const distance=cursorX===null?0:Math.hypot(e.clientX-cursorX,e.clientY-cursorY);
      const speed=Number.isFinite(elapsed)&&elapsed<350?distance/Math.max(10,elapsed):0;
      robotSpeed=robotSpeed*.42+speed*.58;
      const waking=robot.classList.contains('docked');
      if(waking){robot.classList.remove('docked');slowSince=0;robotSpeed=0;moodUntil=now+450;setRobotMood('happy','');}
      cursorX=e.clientX;cursorY=e.clientY;lastPointerTime=now;
      if(!waking&&robotSpeed>1.2){moodUntil=now+850;slowSince=0;setRobotMood('excited');}
      else if(!waking&&robotSpeed<.12){if(!slowSince)slowSince=now;if(now-slowSince>500&&now>moodUntil)setRobotMood('slow');}
      else if(!waking){slowSince=0;if(now>moodUntil)setRobotMood('curious');}
      if(now>moodUntil&&robotMood!=='slow'&&robotMood!=='curious'&&robotSpeed>=.12)setRobotMood('curious');
      targetX=robotClamp(e.clientX+(e.clientX>window.innerWidth-120?-82:29),6,window.innerWidth-72);
      targetY=robotClamp(e.clientY+(e.clientY>window.innerHeight-108?-92:27),84,window.innerHeight-74);
      queueRobot();clearTimeout(robotTimer);clearTimeout(robotSleepTimer);robotTimer=setTimeout(()=>dockRobot(true),1800);
    }
    document.addEventListener('pointermove',handleRobotMovement,{passive:true});
    document.addEventListener('pointerleave',()=>dockRobot(true));
    document.addEventListener('click',e=>{
      if(!canMoveRobot()||e.pointerType==='touch'||!(e.target instanceof Element))return;
      if(e.target.closest('#mascotToggle'))return;
      const action=e.target.closest('button,a,[role="tab"]');
      if(!action)return;
      const now=performance.now();moodUntil=now+1100;
      setRobotMood('happy','');
      queueRobot();
    },{passive:true});
    function resetRobotMotion(){clearRobotTimers();if(robotFrame)cancelAnimationFrame(robotFrame);robotFrame=0;dockRobot();scheduleBlink();}
    window.addEventListener('resize',resetRobotMotion,{passive:true});
    motionPreference.addEventListener('change',resetRobotMotion);
    touchPreference.addEventListener('change',resetRobotMotion);
    document.addEventListener('visibilitychange',resetRobotMotion);
    mascotToggle.addEventListener('click',()=>{
      robotEnabled=!robotEnabled;robot.classList.toggle('is-hidden',!robotEnabled);
      mascotToggle.setAttribute('aria-pressed',String(robotEnabled));mascotToggle.textContent=robotEnabled?'Pause bot':'Show bot';
      resetRobotMotion();
    });
    dockRobot();scheduleBlink();paintRobot();
    quickFilter("all");
