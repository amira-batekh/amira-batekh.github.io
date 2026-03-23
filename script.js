(function(){
  // ========== MASCOT ASSISTANT ==========
  const mascotMessages = {
    welcome: ["👋 Welcome to Emerse!", "Let's build your emergency fund plan together!", "I'm here to guide you through every step!"],
    planning: ["📋 Answer these questions honestly for the best plan!", "Your unique situation deserves a unique plan!", "We're learning all about you to create the perfect fit!"],
    halfway: ["💪 You're halfway there!", "Great progress! Keep going!", "Almost done with your assessment!"],
    results: ["🎉 Your plan is ready!", "Look at that roadmap to financial security!", "Time to start executing your plan!"],
    milestone: ["🏆 You hit a milestone!", "Celebration time! Keep up the momentum!", "Look at that progress!"]
  };

  let mascotState = 'welcome';
  const mascotCharacter = document.getElementById('mascotCharacter');
  const mascotText = document.getElementById('mascotText');
  
  function updateMascot(state, customMessage = null) {
    if(customMessage) {
      mascotText.textContent = customMessage;
    } else {
      const messages = mascotMessages[state] || mascotMessages.welcome;
      mascotText.textContent = messages[Math.floor(Math.random() * messages.length)];
    }
    mascotState = state;
  }

  function changeMascotExpression(emotion = 'happy') {
    const expressions = {
      happy: '🛡️',
      thinking: '🤔',
      excited: '🎉',
      proud: '😊',
      celebrating: '🚀'
    };
    mascotCharacter.textContent = expressions[emotion] || '🛡️';
  }

  // Click mascot for encouragement
  mascotCharacter.addEventListener('click', () => {
    const encouragements = [
      "You've got this! 💪",
      "Financial security is within reach! 🎯",
      "Every dollar saved is a victory! 💰",
      "You're building your future! 🚀",
      "Knowledge is power! 📚",
      "Stay focused on your goal! 🎯",
      "Small steps lead to big changes! 📈"
    ];
    updateMascot('welcome', encouragements[Math.floor(Math.random() * encouragements.length)]);
    changeMascotExpression('excited');
    setTimeout(() => changeMascotExpression('happy'), 2000);
  });

  // Hide mascot on scroll
  const assistantMascot = document.getElementById('assistantMascot');
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    assistantMascot.style.opacity = '0';
    assistantMascot.style.pointerEvents = 'none';
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      assistantMascot.style.opacity = '1';
      assistantMascot.style.pointerEvents = 'auto';
    }, 3000); // Reappear after 3 seconds of no scrolling
  }, {passive: true});

  // Data-driven steps definition with ranges
  const stepsData = [
    {id:'name', title:'Welcome', fields:[{type:'text', id:'name', label:'What should we call you?', required:true, help:'Personalization keeps you engaged and motivated to reach your emergency fund goal.'}]},
    {id:'income', title:'💰 Monthly Income', fields:[{type:'range', id:'income', label:'Monthly take-home income', min:500, max:15000, step:100, required:true, help:'Your income determines how much you can realistically save for emergencies each month.', color:'#3b82f6'}, {type:'toggle', id:'incomeStability', label:'How stable is your income?', options:['Very stable','Somewhat stable','Unpredictable'], required:true, help:'Unstable income requires a larger emergency fund to cover longer periods without work.', color:'#8b5cf6'}]},
    {id:'housing', title:'🏠 Housing Costs', fields:[{type:'range', id:'housing', label:'Housing (rent or mortgage)', min:300, max:5000, step:50, required:true, help:'Housing is your largest expense—knowing it helps calculate how much money is left to save for emergencies.', color:'#10b981'}, {type:'range', id:'utilities', label:'Utilities & phone', min:50, max:500, step:10, required:true, help:'Must-have utilities affect your emergency savings capacity and what emergencies might disrupt these services.', color:'#06b6d4'}, {type:'range', id:'groceries', label:'Groceries & food', min:100, max:1000, step:20, required:true, help:'Essential food costs reduce available funds for emergency savings.', color:'#f59e0b'}]},
    {id:'transport-debt', title:'🚗 Transport & Debt', fields:[{type:'range', id:'transport', label:'Transportation', min:0, max:1000, step:20, required:true, help:'Transport costs reduce what you can save, and car emergencies can drain your fund quickly.', color:'#a55eea'}, {type:'range', id:'debt', label:'Debt payments', min:0, max:2000, step:50, required:true, help:'Current debt reduces how fast you can build your emergency fund.', color:'#ff6b6b'}]},
    {id:'dependents', title:'👨‍👩‍👧 Dependents', fields:[{type:'range', id:'dependents', label:'Number of dependents', min:0, max:10, step:1, required:true, help:'More dependents mean higher emergency costs and a need for larger emergency reserves.', color:'#ee5a6f'}]},
    {id:'savings', title:'💵 Current Savings', fields:[{type:'range', id:'currentSavings', label:'Emergency savings (current)', min:0, max:50000, step:500, required:true, help:'Your starting point helps us determine how much more you need to save for safety.', color:'#0b7285'}]},
    {id:'insurance', title:'🛡️ Insurance Coverage', fields:[{type:'toggle', id:'healthInsurance', label:'Health insurance?', options:['Fully covered','Partial','None'], required:true, help:'Missing insurance means medical emergencies drain your emergency fund completely.', color:'#ec4899'}, {type:'range', id:'healthInsuranceCost', label:'Monthly health insurance cost', min:0, max:1000, step:25, required:false, help:'Insurance premiums are essential costs that reduce your emergency fund savings capacity.', color:'#ec4899', conditional:true, conditionField:'healthInsurance', conditionExclude:'None'}, {type:'toggle', id:'homeInsurance', label:'Home/renters insurance?', options:['Yes','No'], required:true, help:'No insurance means property disasters would completely deplete your emergency fund.', color:'#f97316'}, {type:'range', id:'homeInsuranceCost', label:'Monthly home/renters insurance cost', min:0, max:500, step:10, required:false, help:'Insurance premiums reduce the amount you can save toward your emergency fund.', color:'#f97316', conditional:true, conditionField:'homeInsurance', conditionValue:'Yes'}]},
    {id:'disaster', title:'⚠️ Risk Factors', fields:[{type:'toggle', id:'disasterArea', label:'Disaster-prone area?', options:['No','Yes'], required:true, help:'High-risk areas require larger emergency funds for recovery and temporary housing.', color:'#ef4444'}, {type:'toggle', id:'housingStability', label:'Housing stability?', options:['Stable','Somewhat','Unstable'], required:true, help:'Unstable housing may require emergency relocation costs you need to prepare for.', color:'#d97706'}]},
    {id:'savingsPlan', title:'🎯 Savings Goals', fields:[{type:'range', id:'realisticSave', label:'Monthly savings capacity', min:50, max:5000, step:25, required:true, help:'Realistic savings amount determines how quickly you build an adequate emergency fund.', color:'#10b981'}, {type:'toggle', id:'preparingFor', label:'Biggest concern?', options:['Job loss','Medical','Disaster','General safety'], required:true, help:'Your primary worry helps prioritize which emergencies to prepare for first.', color:'#7c3aed'}]}
  ];

  // ========== AUTHENTICATION ==========
  let currentUser = null;
  const authModal = document.getElementById('authModal');
  const reminderModal = document.getElementById('reminderModal');
  const authForm = document.getElementById('authForm');
  const reminderForm = document.getElementById('reminderForm');
  const userGreeting = document.getElementById('userGreeting');
  const logoutBtn = document.getElementById('logoutBtn');

  // Check if user is already logged in
  function checkAuth(){
    const saved = localStorage.getItem('emerseUser');
    if(saved){
      currentUser = JSON.parse(saved);
      showLoggedInState();
      authModal.style.display = 'none';
      reminderModal.classList.add('hidden');
    } else {
      authModal.style.display = 'flex';
    }
  }

  // Auth mode switching
  let authMode = 'signup';
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      authMode = tab.dataset.mode;
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const confirmGroup = document.getElementById('confirmPasswordGroup');
      const authTitle = document.getElementById('authTitle');
      const authSubtitle = document.getElementById('authSubtitle');
      const authSubmitBtn = document.getElementById('authSubmitBtn');
      
      if(authMode === 'signup'){
        confirmGroup.style.display = 'flex';
        authTitle.textContent = 'Welcome to Emerse';
        authSubtitle.textContent = 'Create your account to get personalized emergency fund insights and savings reminders';
        authSubmitBtn.textContent = 'Create Account';
      } else {
        confirmGroup.style.display = 'none';
        authTitle.textContent = 'Login to Emerse';
        authSubtitle.textContent = 'Access your emergency fund plan and tracking';
        authSubmitBtn.textContent = 'Login';
      }
      
      authForm.reset();
      const errorDiv = authForm.querySelector('.auth-error');
      if(errorDiv) errorDiv.remove();
    });
  });

  // Handle registration & login
  authForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if(!email || !password){
      showAuthError('Please fill in all fields');
      return;
    }

    if(authMode === 'signup'){
      if(password !== confirmPassword){
        showAuthError('Passwords do not match');
        return;
      }
      if(password.length < 6){
        showAuthError('Password must be at least 6 characters');
        return;
      }

      // Create new user
      currentUser = {
        email: email,
        password: password,
        createdAt: new Date().toISOString(),
        reminders: null
      };
    } else {
      // Login mode - check if user exists
      const saved = localStorage.getItem('emerseUser');
      if(!saved){
        showAuthError('Account not found. Please sign up first.');
        return;
      }
      
      const existingUser = JSON.parse(saved);
      if(existingUser.email !== email){
        showAuthError('Email does not match our records');
        return;
      }
      if(existingUser.password !== password){
        showAuthError('Password is incorrect');
        return;
      }
      
      currentUser = existingUser;
    }

    localStorage.setItem('emerseUser', JSON.stringify(currentUser));
    authForm.reset();
    authModal.style.display = 'none';
    reminderModal.classList.remove('hidden');
  });

  // Handle reminder preferences
  reminderForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const frequency = document.querySelector('input[name="frequency"]:checked')?.value;
    const contact = document.querySelector('input[name="contact"]:checked')?.value;

    if(!frequency || !contact){
      alert('Please select both frequency and contact method');
      return;
    }

    currentUser.reminders = { frequency, contact };
    localStorage.setItem('emerseUser', JSON.stringify(currentUser));

    // Show confirmation message
    const oldText = reminderForm.querySelector('button[type="submit"]').textContent;
    reminderForm.querySelector('button[type="submit"]').textContent = `✓ ${frequency.charAt(0).toUpperCase() + frequency.slice(1)} reminders set to ${contact === 'email' ? 'your email' : 'your phone'}`;
    
    setTimeout(()=>{
      reminderModal.classList.add('hidden');
      showLoggedInState();
      showTab('wizard');
    }, 1500);
  });

  // Skip reminders
  document.getElementById('skipReminders').addEventListener('click', ()=>{
    currentUser.reminders = { frequency: 'none', contact: 'none' };
    localStorage.setItem('emerseUser', JSON.stringify(currentUser));
    reminderModal.classList.add('hidden');
    showLoggedInState();
    showTab('wizard');
  });

  // Update UI when logged in
  function showLoggedInState(){
    const emailStart = currentUser.email.split('@')[0];
    userGreeting.textContent = `Welcome, ${emailStart}!`;
    userGreeting.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
  }

  // Logout
  logoutBtn.addEventListener('click', ()=>{
    if(confirm('Are you sure you want to logout?')){
      currentUser = null;
      localStorage.removeItem('emerseUser');
      location.reload();
    }
  });

  function showAuthError(msg){
    let errorDiv = authForm.querySelector('.auth-error');
    if(!errorDiv){
      errorDiv = document.createElement('div');
      errorDiv.className = 'auth-error';
      authForm.insertBefore(errorDiv, authForm.firstChild);
    }
    errorDiv.textContent = msg;
    setTimeout(()=>{ errorDiv.remove(); }, 4000);
  }

  // Check auth on page load
  checkAuth();

  // DOM refs
  const stepsEl = document.getElementById('steps');
  const progressBar = document.getElementById('progressBar');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const resultsSection = document.getElementById('resultsSection');
  const wizardSection = document.getElementById('wizardSection');
  const insightsList = document.getElementById('insightsList');

  // Render steps with ranges and toggles
  stepsData.forEach((s, idx)=>{
    const step = document.createElement('div'); step.className='step'; step.id='step-'+s.id;
    const h = document.createElement('h3'); h.textContent = s.title; step.appendChild(h);
    s.fields.forEach(f=>{
      const fwrap = document.createElement('div'); 
      fwrap.className='field';
      if(f.conditional) {
        fwrap.classList.add('conditional-field');
        fwrap.style.display = 'none';
        fwrap.setAttribute('data-condition-field', f.conditionField);
        if(f.conditionValue) fwrap.setAttribute('data-condition-value', f.conditionValue);
        if(f.conditionExclude) fwrap.setAttribute('data-condition-exclude', f.conditionExclude);
      }
      const label = document.createElement('label'); label.htmlFor = f.id; label.textContent = f.label; fwrap.appendChild(label);
      
      if(f.type==='text'){
        const input = document.createElement('input'); 
        input.type = 'text'; 
        input.id=f.id; 
        input.required=!!f.required; 
        input.placeholder = f.placeholder || '';
        fwrap.appendChild(input);
      } else if(f.type==='range'){
        const rangeWrap = document.createElement('div'); rangeWrap.className='range-wrapper';
        const input = document.createElement('input'); 
        input.type = 'range'; 
        input.id=f.id; 
        input.min = f.min; 
        input.max = f.max; 
        input.step = f.step;
        input.value = f.min;
        input.style.setProperty('--color', f.color || '#3b82f6');
        input.className='range-input';
        
        const valueDisplay = document.createElement('div'); 
        valueDisplay.className='range-value';
        valueDisplay.style.color = f.color || '#3b82f6';
        valueDisplay.style.fontWeight = '700';
        const isMoney = f.id !== 'dependents';
        valueDisplay.textContent = isMoney ? '$' + f.min.toLocaleString() : f.min.toLocaleString();
        
        input.addEventListener('input', (e)=>{
          const val = parseFloat(e.target.value);
          valueDisplay.textContent = isMoney ? '$' + val.toLocaleString() : val.toLocaleString();
        });
        
        rangeWrap.appendChild(input);
        rangeWrap.appendChild(valueDisplay);
        fwrap.appendChild(rangeWrap);
      } else if(f.type==='toggle'){
        const toggleWrap = document.createElement('div'); toggleWrap.className='toggle-wrapper';
        
        f.options.forEach((opt, idx)=>{
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'toggle-btn' + (idx===0 ? ' active' : '');
          btn.textContent = opt;
          btn.style.color = idx===0 ? '#fff' : f.color || '#3b82f6';
          btn.style.setProperty('--toggle-color', f.color || '#3b82f6');
          btn.dataset.value = opt;
          btn.addEventListener('click', (e)=>{
            e.preventDefault();
            toggleWrap.querySelectorAll('.toggle-btn').forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(f.id).value = opt;
            // Update conditional fields based on this toggle
            const stepEl = step.closest('.step') || step;
            updateConditionalFields(f.id, opt, stepEl);
          });
          toggleWrap.appendChild(btn);
        });
        
        const hidden = document.createElement('input');
        hidden.type = 'hidden';
        hidden.id = f.id;
        hidden.value = f.options[0];
        toggleWrap.appendChild(hidden);
        fwrap.appendChild(toggleWrap);
      }
      
      if(f.help){
        const helpWrap = document.createElement('div'); helpWrap.className='help-section';
        const whyLabel = document.createElement('div'); whyLabel.className='why-label'; whyLabel.textContent = 'Why?';
        const helpText = document.createElement('div'); helpText.className='help small muted'; helpText.textContent = f.help;
        helpWrap.appendChild(whyLabel);
        helpWrap.appendChild(helpText);
        fwrap.appendChild(helpWrap);
      }
      step.appendChild(fwrap);
    });
    stepsEl.appendChild(step);
  });

  let current = 0;
  const total = stepsData.length;
  const getStepEl = i => document.getElementById('step-'+stepsData[i].id);

  // Update visibility of conditional fields based on toggle selection
  function updateConditionalFields(fieldId, selectedValue, stepEl){
    if(!stepEl) return;
    const conditionalFields = stepEl.querySelectorAll('[data-condition-field]');
    conditionalFields.forEach(field=>{
      const conditionField = field.getAttribute('data-condition-field');
      if(conditionField === fieldId){
        const conditionValue = field.getAttribute('data-condition-value');
        const conditionExclude = field.getAttribute('data-condition-exclude');
        let shouldShow = false;
        
        if(conditionValue && selectedValue === conditionValue){
          shouldShow = true;
        } else if(conditionExclude && selectedValue !== conditionExclude){
          shouldShow = true;
        }
        
        field.style.display = shouldShow ? 'block' : 'none';
        if(shouldShow){
          const input = field.querySelector('input');
          if(input) input.required = false;
        }
      }
    });
  }

  function showStep(i){
    // hide all
    for(let j=0;j<total;j++){ getStepEl(j).classList.remove('active'); }
    getStepEl(i).classList.add('active');
    prevBtn.disabled = i===0;
    nextBtn.textContent = i===total-1 ? '🎉 Get My Plan' : 'Next →';
    const progressPercent = Math.round((i / (total-1)) * 100);
    progressBar.style.width = `${progressPercent}%`;
    
    // Update mascot based on progress
    if(i === 0) {
      updateMascot('planning');
      changeMascotExpression('thinking');
    } else if(progressPercent >= 50 && progressPercent < 100) {
      updateMascot('halfway');
      changeMascotExpression('proud');
    } else if(i === total - 1) {
      updateMascot('results');
      changeMascotExpression('excited');
    }
    
    window.scrollTo({top: document.getElementById('wizardSection').offsetTop - 20, behavior:'smooth'});
  }

  showStep(0);

  prevBtn.addEventListener('click',()=>{ if(current>0){ current--; showStep(current);} });
  nextBtn.addEventListener('click',()=>{ if(current < total-1){
      // validate current step
      const valid = validateStep(current);
      if(!valid) return;
      current++; showStep(current);
    } else {
      if(!validateStep(current)) return;
      // collect and compute
      const data = collectData();
      try {
        computeAndShow(data);
      } catch(err) {
        console.error('Error computing results:', err);
        alert('Error calculating results. Please check your inputs.');
      }
    }
  });

  // Start CTA buttons
  document.getElementById('startBtn').addEventListener('click', ()=>{ showTab('wizard'); });
  document.getElementById('startTop').addEventListener('click', ()=>{ showTab('wizard'); });
  const footerCTA = document.getElementById('footerCTA');
  if(footerCTA) footerCTA.addEventListener('click', ()=>{ showTab('wizard'); });
  
  // Learn more button - scroll to facts section
  document.getElementById('learnMoreBtn').addEventListener('click', ()=>{
    const factsSection = document.getElementById('facts');
    if(factsSection) {
      factsSection.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });

  function showTab(tab){
    document.getElementById('wizardSection').classList.toggle('hidden', tab!=='wizard');
    const wizardEl = document.getElementById('wizardSection');
    const mascot = document.getElementById('assistantMascot');
    if(tab === 'wizard'){
      mascot.style.display = 'none';
      setTimeout(() => {
        wizardEl.scrollIntoView({behavior:'smooth', block:'start'});
      }, 100);
    } else {
      mascot.style.display = 'block';
    }
  }

  function validateStep(i){
    const step = getStepEl(i);
    const inputs = step.querySelectorAll('input[type="text"],input[type="range"],select');
    for(const el of inputs){
      if(!el.value || el.value === ''){
        alert('Please complete all fields before proceeding');
        el.focus();
        return false;
      }
    }
    return true;
  }

  function collectData(){
    const out = {};
    stepsData.forEach(s=> s.fields.forEach(f=>{
      const el = document.getElementById(f.id);
      if(el){
        if(el.type === 'range'){
          out[f.id] = Number(el.value) || 0;
        } else if(el.type === 'hidden'){
          out[f.id] = el.value || '';
        } else if(el.tagName === 'SELECT'){
          out[f.id] = el.value || '';
        } else {
          out[f.id] = el.value || '';
        }
      } else {
        console.warn('Element not found:', f.id);
        out[f.id] = null;
      }
    }));
    console.log('Collected data:', out);
    return out;
  }

  function computeAndShow(d){
    try {
      // Monthly need sums
      const monthlyNeed = Math.max(100, (Number(d.housing)||0) + (Number(d.utilities)||0) + (Number(d.groceries)||0) + (Number(d.transport)||0) + (Number(d.debt)||0));

      // base months by income stability
      let baseMonths = 3;
      if(d.incomeStability && d.incomeStability.includes('Somewhat')) baseMonths=6;
      if(d.incomeStability && d.incomeStability.includes('Unpredictable')) baseMonths=9;

      // dependents increase months slightly
      const dependents = Number(d.dependents)||0;
      baseMonths += Math.max(0, dependents * 0.5);

      // risk multipliers
      let multiplier = 1.0;
      if(d.healthInsurance && d.healthInsurance.includes('None')) multiplier += 0.25;
      else if(d.healthInsurance && d.healthInsurance.includes('Partial')) multiplier += 0.10;
      if(d.homeInsurance && d.homeInsurance === 'No') multiplier += 0.10;
      if(d.disasterArea && d.disasterArea === 'Yes') multiplier += 0.25;
      if(d.housingStability && d.housingStability === 'Unstable') multiplier += 0.20;
      if(d.incomeStability && d.incomeStability.includes('Unpredictable')) multiplier += 0.2;

      const recommendedFund = Math.max(500, Math.round(monthlyNeed * baseMonths * multiplier));
      const currentSavings = Math.max(0, Number(d.currentSavings) || 0);
      const remaining = Math.max(0, recommendedFund - currentSavings);

      // monthly savings goal
      const realistic = Math.max(0, Number(d.realisticSave) || 0);
      let monthsToGoal = realistic > 0 ? Math.ceil(remaining/realistic) : Math.max(1, Math.ceil(remaining / Math.max(100, (recommendedFund/12))));
      if(remaining <= 0) monthsToGoal = 0;
      const monthlyGoal = realistic > 0 ? realistic : Math.max(50, Math.round(remaining / Math.max(1, monthsToGoal)));
      const weeklyGoal = Math.round((monthlyGoal / 4.33) * 100)/100;
      const progressPct = recommendedFund > 0 ? Math.min(100, Math.round((currentSavings / recommendedFund)*100)) : 0;

      // risk level
      let riskScore = 0;
      if(d.incomeStability && d.incomeStability.includes('Very')) riskScore += 0; 
      else if(d.incomeStability && d.incomeStability.includes('Somewhat')) riskScore += 1; 
      else riskScore += 2;
      if(d.healthInsurance && d.healthInsurance.includes('None')) riskScore += 2; 
      else if(d.healthInsurance && d.healthInsurance.includes('Partial')) riskScore += 1;
      if(d.homeInsurance && d.homeInsurance === 'No') riskScore += 1;
      if(d.disasterArea && d.disasterArea === 'Yes') riskScore += 2;
      if(d.housingStability && d.housingStability === 'Unstable') riskScore += 2;
      if(dependents>0) riskScore += Math.min(2, Math.floor(dependents/2));

      let riskLevel = 'Low'; 
      if(riskScore>=6) riskLevel='High'; 
      else if(riskScore>=3) riskLevel='Medium';

      // fill UI
      document.getElementById('recommendedFund').textContent = formatCurrency(recommendedFund);
      document.getElementById('currentSavingsLbl').textContent = formatCurrency(currentSavings);
      document.getElementById('remainingLbl').textContent = formatCurrency(remaining);
      document.getElementById('monthlyGoalLbl').textContent = formatCurrency(monthlyGoal);
      document.getElementById('monthsLbl').textContent = monthsToGoal;
      document.getElementById('progressPct').textContent = progressPct + '%';
      document.getElementById('weeklyLbl').textContent = formatCurrency(weeklyGoal);
      
      // Update risk badge
      const riskBadge = document.getElementById('riskBadge');
      riskBadge.textContent = riskLevel + ' Risk';
      if(riskLevel === 'High') riskBadge.style.background = 'rgba(218, 35, 35, 0.3)';
      else if(riskLevel === 'Medium') riskBadge.style.background = 'rgba(255,193,7,0.3)';
      else riskBadge.style.background = 'rgba(76,175,80,0.3)';
      
      // Update plan frequency
      document.getElementById('frequencyAmount').textContent = formatCurrency(monthlyGoal);
      const userReminders = JSON.parse(localStorage.getItem('emerseUser'))?.reminders || {};
      const freqText = userReminders.frequency === 'biweekly' ? 'every 2 weeks' : userReminders.frequency === 'monthly' ? 'every month' : 'regularly';
      document.getElementById('planFrequency').textContent = freqText.charAt(0).toUpperCase() + freqText.slice(1);

      // Generate financial health score instead of pie chart
      generateFinancialHealth(d, riskScore, riskLevel);

      // insights generation
      const insights = [];
      if(d.incomeStability && d.incomeStability.includes('Unpredictable')) insights.push('Your income stability suggests you should aim for a larger emergency fund.');
      if(d.healthInsurance && d.healthInsurance.includes('None')) insights.push('Lack of health insurance increases financial risk — consider a larger buffer.');
      if(dependents>0) insights.push('Having dependents increases your monthly responsibility — factor this into your target.');
      if(d.disasterArea && d.disasterArea === 'Yes') insights.push('Living in a disaster-prone area increases your savings target.');
      insights.push('Start with a $1,000 emergency starter fund if the full goal feels too large.');
      insights.push('Keep your emergency fund in a separate high-yield savings account.');

      // Don't render insights - removed per user request
      // renderInsights(insights);

      // Render milestones only if they have started saving
      if(currentSavings > 0){
        renderMilestones(recommendedFund, currentSavings, monthlyGoal);
        document.getElementById('milestonesCard').classList.remove('hidden');
      } else {
        document.getElementById('milestonesCard').classList.add('hidden');
      }

      // Store data for fund updates
      window._globalFundData = {
        recommendedFund, currentSavings, monthlyNeed, remaining, monthlyGoal, 
        weeklyGoal, monthsToGoal, progressPct, riskLevel, riskScore, name: d.name
      };

      // Render partner discounts
      renderPartnerDiscounts();

      // show results
      wizardSection.classList.add('hidden');
      resultsSection.classList.remove('hidden');
      
      // Update mascot for results page
      updateMascot('results', `🎉 Amazing ${d.name}! Your personalized plan is ready!`);
      changeMascotExpression('celebrating');

      // Save pack for download
      const resultPack = {name:d.name, recommendedFund, monthlyNeed, currentSavings, remaining, monthlyGoal, weeksGoal:weeklyGoal, monthsToGoal, progressPct, riskLevel, timestamp:Date.now()};
      window._emerseLast = resultPack;
    } catch(err) {
      console.error('Error in computeAndShow:', err);
      console.error('Data:', d);
      alert('Error calculating results: ' + err.message + '. Please refresh and try again.');
    }
  }

  function renderInsights(arr){
    insightsList.innerHTML='';
    arr.forEach(t=>{ const c=document.createElement('div'); c.className='insight-card'; c.textContent = t; insightsList.appendChild(c); });
  }

  function generateFinancialHealth(d, riskScore, riskLevel) {
    // Calculate health score (inverse of risk)
    const maxRisk = 10;
    const healthScore = Math.max(0, Math.min(100, Math.round((1 - (riskScore / maxRisk)) * 100)));
    
    const healthIndicator = document.getElementById('healthIndicator');
    const healthLabel = document.getElementById('healthLabel');
    const healthTips = document.getElementById('healthTips');
    
    if(!healthIndicator || !healthLabel || !healthTips) return;
    
    const healthColor = healthScore >= 70 ? '#4CAF50' : healthScore >= 40 ? '#FFC107' : '#FF6B6B';
    const statusText = healthScore >= 70 ? 'Strong' : healthScore >= 40 ? 'Moderate' : 'Needs Attention';
    
    // Create radial progress circle
    healthIndicator.innerHTML = `
      <svg width="120" height="120" style="transform: rotate(-90deg)">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#e0e0e0" stroke-width="8"></circle>
        <circle cx="60" cy="60" r="50" fill="none" stroke="${healthColor}" stroke-width="8" stroke-dasharray="${(healthScore / 100) * 314}" stroke-dashoffset="0" style="transition: stroke-dasharray 1s ease"></circle>
      </svg>
      <div style="position: absolute; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="font-size: 32px; font-weight: bold; color: ${healthColor};">${healthScore}</div>
        <div style="font-size: 12px; color: #666;">out of 100</div>
      </div>
    `;
    
    healthLabel.innerHTML = `
      <div style="color: ${healthColor}; font-size: 18px; font-weight: 600;">${statusText}</div>
      <div style="font-size: 13px; color: #666; margin-top: 8px;">Financial Health Score</div>
    `;
    
    // Generate personalized health tips
    const tips = [];
    
    // Specific risk-based tips
    const dependents = Number(d.dependents) || 0;
    const incomeStability = d.incomeStability || '';
    const healthInsurance = d.healthInsurance || '';
    const disasterArea = d.disasterArea || '';
    
    tips.push('<strong>💡 Your Financial Health Snapshot:</strong>');
    
    if (incomeStability.includes('Unpredictable')) {
      tips.push('📌 <strong>Income Instability Detected:</strong> Building a larger emergency fund should be your priority. Aim for 6 months of expenses.');
    }
    
    if (healthInsurance.includes('None')) {
      tips.push('📌 <strong>Critical Gap:</strong> Without health insurance, a single medical incident could devastate your finances. Explore coverage options immediately.');
    } else if (healthInsurance.includes('Partial')) {
      tips.push('📌 <strong>Limited Coverage:</strong> Your insurance has gaps. Factor in out-of-pocket medical costs when planning.');
    }
    
    if (dependents > 0) {
      tips.push(`📌 <strong>Dependent Responsibility:</strong> You support ${dependents} dependent${dependents > 1 ? 's' : ''}. They make financial security even more critical.`);
    }
    
    if (disasterArea === 'Yes') {
      tips.push('📌 <strong>Location Risk:</strong> You live in a disaster-prone area. Consider this in your emergency fund target.');
    }
    
    if (healthScore >= 70) {
      tips.push(`✅ <strong>You're Building Well:</strong> Your financial position is strong. Keep building this fund and stay consistent.`);
    } else if (healthScore >= 40) {
      tips.push('⚠️ <strong>Action Needed:</strong> Your financial health needs improvement. Focus on the immediate risks above and build your emergency fund.');
    } else {
      tips.push('🚨 <strong>Priority Alert:</strong> Multiple financial vulnerabilities need attention. Start with a small $1,000 fund to build momentum.');
    }
    
    healthTips.innerHTML = tips.join('');
  }

  function renderMilestones(goal, current, monthlyGoal){
    const tracker = document.getElementById('milestonesTracker');
    if(!tracker) return;
    tracker.innerHTML = '';
    
    // Define milestones with rewards
    const milestones = [
      {percent: 0.25, label: 'Starter Fund', emoji: '🚀', points: 100, reward: '100 SafePoints'},
      {percent: 0.50, label: 'Halfway There', emoji: '⏱️', points: 250, reward: '250 SafePoints'},
      {percent: 0.75, label: 'Almost Done', emoji: '💪', points: 500, reward: '500 SafePoints'},
      {percent: 1.00, label: 'Full Goal Reached', emoji: '🎉', points: 1000, reward: '1000 SafePoints + Achievement Badge'}
    ];
    
    // Find first uncompleted milestone
    let nextMilestoneIndex = milestones.length;
    for(let i = 0; i < milestones.length; i++){
      const targetAmount = Math.round(goal * milestones[i].percent);
      if(current < targetAmount){
        nextMilestoneIndex = i;
        break;
      }
    }
    
    // Show milestones up to and including the next uncompleted one
    for(let i = 0; i <= nextMilestoneIndex && i < milestones.length; i++){
      const m = milestones[i];
      const targetAmount = Math.round(goal * m.percent);
      const isCompleted = current >= targetAmount;
      const isActive = i === nextMilestoneIndex;
      
      const item = document.createElement('div');
      item.className = 'milestone-item' + (isCompleted ? ' completed' : '') + (isActive ? ' active' : '');
      
      const percent = Math.min(100, Math.round((current / targetAmount) * 100)) || 0;
      const checkmark = isCompleted ? '✓ UNLOCKED' : Math.round((current / targetAmount) * 100) + '%';
      
      let rewardText = '';
      if(isCompleted){
        rewardText = `<div class="milestone-reward">+${m.points} ${m.points === 1000 && m.reward.includes('Badge') ? m.reward : 'SafePoints'}</div>`;
      } else if(isActive){
        rewardText = `<div class="milestone-next">Next reward: ${m.reward}</div>`;
      }
      
      item.innerHTML = `
        <div class="milestone-check">${checkmark}</div>
        <div class="milestone-content">
          <div class="milestone-label">${m.emoji} ${m.label}</div>
          <div class="milestone-amount">${formatCurrency(targetAmount)}</div>
          ${rewardText}
        </div>
      `;
      tracker.appendChild(item);
    }
  }

  function formatCurrency(n){
    if (n === null || n === undefined) return '$0';
    const num = typeof n === 'number' ? n : Number(n) || 0;
    const formatted = new Intl.NumberFormat('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 2}).format(num);
    return '$' + formatted;
  }

  // Partner discounts data
  const partnerDiscounts = [
    {name: 'UNiDAYS', discount: '15% off', category: '🎓 Student & Lifestyle'},
    {name: 'Spotify Family', discount: 'Save $12/mo', category: '🎵 Entertainment'},
    {name: 'Amazon Prime', discount: '20% off groceries', category: '🛒 Shopping & Groceries'},
    {name: 'T-Mobile', discount: 'Switch & Save', category: '📱 Mobile Plans'},
    {name: 'DoorDash+', discount: 'Free delivery', category: '🍔 Food & Dining'},
    {name: 'Calm Premium', discount: '30% off', category: '🧘 Health & Wellness'},
    {name: 'Apple Music', discount: 'Student pricing', category: '🎵 Entertainment'},
    {name: 'GrubHub+', discount: 'Unlimited free delivery', category: '🍔 Food & Dining'}
  ];

  function renderPartnerDiscounts() {
    const partnersGrid = document.getElementById('partnersGrid');
    if (!partnersGrid) return;
    
    partnersGrid.innerHTML = '';
    partnerDiscounts.forEach(partner => {
      const partnerEl = document.createElement('div');
      partnerEl.className = 'partner-item';
      partnerEl.innerHTML = `
        <div class="partner-name">${partner.name}</div>
        <div class="partner-discount">${partner.discount}</div>
        <div class="partner-category">${partner.category}</div>
      `;
      partnersGrid.appendChild(partnerEl);
    });
  }

  const newsStories = [
    {title:'💡 Saving Suggestion', text:'Define what an emergency means to you first. This ensures you only use your funds on something truly crucial, preventing unnecessary depletion.'},
    {title:'💡 Saving Suggestion', text:'Avoid keeping emergency savings in cash, illiquid accounts, or risky investments. Use a high-yield savings account instead for safety and growth.'},
    {title:'🎯 Expert Advice', text:'Take advantage of one-time opportunities to save: tax refunds, cash gifts, reimbursements, and bonuses. These boost your fund quickly.'},
    {title:'🎯 Expert Advice', text:'Know the difference: Spending shocks are unplanned expenses. Income shocks are unplanned loss of income. Your fund protects you from both.'},
    {title:'📊 Fast Facts', text:'24% of American consumers have NO emergency savings at all. Don\'t be part of this statistic. Start today, even with $100.'},
    {title:'📊 Fast Facts', text:'The rule of thumb: Save 3-6 months of expenses. That\'s your safety net for job loss, illness, or major emergencies.'},
    {title:'📊 Fast Facts', text:'Good news: Account holders don\'t need to prove it\'s an emergency to make a withdrawal. Your money, your rules.'},
    {title:'📊 Fast Facts', text:'Generational data: 16% of Baby Boomers, 24% of Gen X, 28% of Millennials, 34% of Gen Z have no emergency savings. Build yours now.'},
    {title:'📊 Fast Facts', text:'Critical stat: 1 in 3 Americans have more credit card debt than emergency savings. Break this cycle with Emerse.'},
    {title:'Coffee spending', text:'Average person spends $1,100/year on coffee. Over 30 years, that\'s $33,000+ — enough for a full emergency fund.'},
    {title:'Subscription waste', text:'Americans average 8+ active subscriptions, costing $150-300/month ($1,800-3,600/year). Many forgotten and unused.'},
    {title:'Impulse shopping', text:'35% of purchases are impulse buys. Americans waste $5,400/year on items they don\'t need or use.'},
    {title:'Dining out costs', text:'Eating out averages $200-300/month ($2,400-3,600/year). Home cooking saves 70% while building savings fast.'},
    {title:'Fast fashion impact', text:'Average person buys 60+ clothing items yearly, wearing only 20%. 92 million tons of textile waste annually.'},
    {title:'Energy waste', text:'Leaving devices plugged in, phantom power drains cost $100-200/year — enough for starter emergency fund.'},
    {title:'Grocery shrinkflation', text:'Brands reduce package size without price cuts. Smart shoppers save $500-1,000/year by comparing unit prices.'},
    {title:'Streaming overload', text:'Average household has 4+ streaming services ($40-60/month). Consolidating saves $300-720/year.'},
    {title:'Gym membership trap', text:'60% of gym members never go. Average wasted: $300-600/year. Outdoor exercise is free and healthier.'},
    {title:'Delivery fees drain', text:'Food delivery adds 20-30% to orders. Annual delivery habit: $2,000-5,000 wasted. Cook and save.'},
    {title:'Unused subscriptions', text:'Average person forgets about 2-3 subscriptions. 38% of subscriptions are never used. Audit monthly!'},
    {title:'Brand loyalty costs', text:'Name brands cost 20-40% more for identical generic items. Smart swaps save $1,200+/year.'},
    {title:'Convenience tax', text:'Pre-cut veggies cost 3x more. Pre-made meals cost 2-3x more. Prep time: 30 min. Savings: $2,000+/year.'},
    {title:'Parking & late fees', text:'Average person pays $500/year in parking fees, late charges, overdrafts. Simple tracking prevents all.'},
    {title:'Unnecessary upgrades', text:'Buying latest phone yearly costs $1,000+. Keeping phones 3+ years saves $6,000+ without performance loss.'},
    {title:'Happy hour trap', text:'Weekly drinks average $50-100. Monthly social spending: $200-400. Suggest free hangouts, save $2,400/year.'},
    {title:'Bank fees', text:'Monthly bank fees, ATM charges, overdraft penalties: $180-300/year. Switch to fee-free online banks now.'},
    {title:'Package deals', text:'Buy more save more marketing costs $600/year on unwanted items. Stick to needs-based shopping.'},
    {title:'Insurance rates', text:'Not comparing insurance rates every 2-3 years costs $600-1,200/year in overpayment. Shop around!'},
    {title:'Refinance delays', text:'Delaying mortgage refinance when rates drop costs $3,000-8,000/year. Review rates quarterly.'},
    {title:'Loyalty programs', text:'Reward programs cost more in extra purchases than points earned. Spend discipline beats rewards chasing.'},
    {title:'Sale spending trap', text:'Buying off-sale items at reduced prices still costs more than needs-based budgeting. Save $1,500+/year.'}
  ];

  let currentNewsIdx = 0;
  function rotateNews(){
    const container = document.getElementById('tickerContainer');
    if(!container || newsStories.length===0) return;
    const story = newsStories[currentNewsIdx];
    container.innerHTML = `<div class="ticker-item"><h4>${story.title}</h4><p>${story.text}</p></div>`;
    currentNewsIdx = (currentNewsIdx + 1) % newsStories.length;
  }
  rotateNews();
  setInterval(rotateNews, 6000);

  // Save and restart
  document.getElementById('saveBtn').addEventListener('click', ()=>{
    const data = window._emerseLast ? JSON.stringify(window._emerseLast,null,2) : '{}';
    const blob = new Blob([data],{type:'application/json'}); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download='emerse-result.json'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });
  document.getElementById('restartBtn').addEventListener('click', ()=>{ resultsSection.classList.add('hidden'); wizardSection.classList.remove('hidden'); current=0; showStep(current); progressBar.style.width='0%'; window._emerseLast=null; });

  // Add Funds functionality
  document.getElementById('addFundsBtn').addEventListener('click', ()=>{
    const input = document.getElementById('addFundsInput');
    const amount = Number(input.value);
    
    if(!amount || amount < 1){
      alert('Please enter a valid amount');
      input.focus();
      return;
    }

    if(!window._globalFundData){
      alert('Please complete the quiz first');
      return;
    }

    // Update current savings
    const fundData = window._globalFundData;
    fundData.currentSavings = Math.round((fundData.currentSavings + amount) * 100) / 100;
    fundData.remaining = Math.max(0, fundData.recommendedFund - fundData.currentSavings);
    fundData.progressPct = fundData.recommendedFund > 0 ? Math.min(100, Math.round((fundData.currentSavings / fundData.recommendedFund)*100)) : 0;
    fundData.monthsToGoal = fundData.monthlyNeed > 0 ? Math.ceil(fundData.remaining / fundData.monthlyNeed) : 0;

    // Update UI
    document.getElementById('currentSavingsLbl').textContent = formatCurrency(fundData.currentSavings);
    document.getElementById('remainingLbl').textContent = formatCurrency(fundData.remaining);
    document.getElementById('progressPct').textContent = fundData.progressPct + '%';
    document.getElementById('monthsLbl').textContent = fundData.monthsToGoal;

    // Show milestones if savings > 0
    if(fundData.currentSavings > 0){
      renderMilestones(fundData.recommendedFund, fundData.currentSavings, fundData.monthlyNeed);
      document.getElementById('milestonesCard').classList.remove('hidden');
    }

    // Clear input and show feedback
    input.value = '';
    const btn = document.getElementById('addFundsBtn');
    const originalText = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = '#10b981';
    setTimeout(()=>{
      btn.textContent = originalText;
      btn.style.background = '';
      input.focus();
    }, 2000);

    // Update mascot
    updateMascot('results', `🎉 Great job, ${fundData.name}! You added $${amount} to your emergency fund!`);
  });

  // Allow Enter key in add funds input
  document.getElementById('addFundsInput').addEventListener('keypress', (e)=>{
    if(e.key === 'Enter'){
      document.getElementById('addFundsBtn').click();
    }
  });

  // Pie chart drawing function
  function drawExpenseChart(d){
    const canvas = document.getElementById('expenseChart');
    if(!canvas || !canvas.getContext) return;
    
    const ctx = canvas.getContext('2d');
    const expenses = {
      housing: Math.max(0, Number(d.housing) || 0),
      utilities: Math.max(0, Number(d.utilities) || 0),
      groceries: Math.max(0, Number(d.groceries) || 0),
      transport: Math.max(0, Number(d.transport) || 0),
      debt: Math.max(0, Number(d.debt) || 0)
    };
    
    const total = Object.values(expenses).reduce((a,b)=>a+b, 0) || 1;
    const colors = ['#0b7285', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b'];
    const labels = ['Housing', 'Utilities', 'Groceries', 'Transport', 'Debt'];
    const values = Object.values(expenses);
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 90;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let currentAngle = -Math.PI / 2;
    values.forEach((val, idx) => {
      if(val <= 0) return; // Skip zero values
      
      const sliceAngle = (val / total) * 2 * Math.PI;
      const endAngle = currentAngle + sliceAngle;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = colors[idx];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      currentAngle = endAngle;
    });
    
    // Draw legend
    const legend = document.getElementById('chartLegend');
    legend.innerHTML = '';
    labels.forEach((label, idx) => {
      const item = document.createElement('div');
      item.className = 'legend-item';
      const pct = total > 0 ? ((values[idx] / total) * 100).toFixed(0) : 0;
      item.innerHTML = `<div class="legend-dot" style="background:${colors[idx]}"></div><span>${label}: ${pct}%</span>`;
      legend.appendChild(item);
    });
  }

  // Chat widget functionality
  window.toggleChat = function(){
    const body = document.querySelector('.chat-body');
    const toggle = document.getElementById('chatToggle');
    body.classList.toggle('hidden');
    toggle.textContent = body.classList.contains('hidden') ? '+' : '−';
  }

  window.sendChat = function(){
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if(!msg) return;
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg user';
    msgDiv.innerHTML = `<p>${msg}</p>`;
    document.getElementById('chatMessages').appendChild(msgDiv);
    input.value = '';
    
    // Auto-scroll
    const msgContainer = document.getElementById('chatMessages');
    msgContainer.scrollTop = msgContainer.scrollHeight;
    
    // Bot response
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-msg bot';
      const responses = [
        'Great question! 💡 Remember, an emergency fund gives you peace of mind and financial flexibility when unexpected costs arise.',
        'You can start small! 🌱 Even saving $50/week ($2,600/year) builds momentum. Start where you are and grow from there.',
        'That\'s smart thinking! 🎯 A structured savings plan makes reaching goals achievable. You\'ve got this!',
        'Good point! 💪 Having dependents means planning for them too. Emerse calculates for your whole household.',
        'Exactly right! 📊 Your personalized target is based on YOUR situation, not generic advice. That\'s the Emerse approach.',
        'Perfect! 🏆 Keeping your emergency fund separate prevents the temptation to dip into it. High-yield savings = wins!'
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      botMsg.innerHTML = `<p>${randomResponse}</p>`;
      msgContainer.appendChild(botMsg);
      msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 600);
  }
  
  // Allow Enter key in chat
  document.getElementById('chatInput').addEventListener('keypress', (e) => {
    if(e.key === 'Enter') window.sendChat();
  });

})();