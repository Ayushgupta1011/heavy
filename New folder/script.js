var G={Chest:['Upper chest','Lower chest'],Shoulders:['Front delts','Side delts','Rear delts'],Arms:['Biceps','Triceps','Forearms'],Core:['Abs','Obliques'],Back:['Traps','Lats','Lower back'],Glutes:['Glutes'],Legs:['Quads','Hamstrings','Calves']},
COL={Chest:'#e10600',Shoulders:'#e10600',Arms:'#e10600',Core:'#e10600',Back:'#e10600',Glutes:'#e10600',Legs:'#e10600'};
var FN={'Upper chest':'Pushes your arm up and forward and lifts it overhead.','Lower chest':'Pushes your arm forward and down, as when pushing a door or doing a push-up.','Front delts':'Raises your arm forward and helps you press things overhead.','Side delts':'Raises your arm out to the side.','Rear delts':'Pulls your arm backward and keeps your shoulders upright.','Biceps':'Bends your elbow and turns your palm upward.','Triceps':'Straightens your elbow so you can push things away.','Forearms':'Control your wrist movement and your grip strength.','Abs':'Bend your trunk forward and brace your core to protect your spine.','Obliques':'Twist and side-bend your trunk and help stabilise your spine.','Traps':'Lift and pull back your shoulder blades and support your neck.','Lats':'Pull your arms down and back, as in pulling or climbing.','Lower back':'Keeps your spine upright and helps you bend and lift safely.','Glutes':'Extend your hip so you can stand, climb and push off the ground.','Quads':'Straighten your knee to stand up, squat and climb stairs.','Hamstrings':'Bend your knee and extend your hip when you run or lift.','Calves':'Point your foot down so you can walk, run and jump.'};
var X=[
'Upper chest|Incline dumbbell press|d|Intermediate|Set a bench to 30 degrees and hold dumbbells at chest level;Press up and slightly together over your upper chest;Lower slowly to chest level|Keep shoulder blades pulled back.',
'Upper chest|Feet-elevated push-up|b|Intermediate|Put your hands on the floor and your feet on a chair;Lower your chest to the floor with elbows at 45 degrees;Push back up in a straight line|Higher feet shift work to the upper chest.',
'Lower chest|Dumbbell bench press|d|Beginner|Lie on a bench with dumbbells at chest height;Press up until your arms are straight;Lower slowly until elbows are just below the bench|Keep your feet flat and shoulders down.',
'Lower chest|Push-up|b|Beginner|Start in a high plank with hands just wider than shoulders;Lower your chest toward the floor;Push back up keeping your body straight|Drop to your knees if you need to.',
'Front delts|Dumbbell shoulder press|d|Beginner|Hold dumbbells at shoulder height;Press straight overhead until your arms lock out;Lower back to your shoulders|Tighten your core and glutes.',
'Front delts|Pike push-up|b|Intermediate|Start in downward dog with hips high;Bend your elbows to lower your head toward the floor;Press back up|Walk your feet closer to make it harder.',
'Side delts|Lateral raise|d|Beginner|Stand holding light dumbbells at your sides;Raise your arms out to shoulder height;Lower slowly|Lead with your elbows.',
'Side delts|Arm circles|b|Beginner|Extend your arms out to the sides;Make small circles forward for 15 reps;Reverse the direction|Keep your shoulders down.',
'Rear delts|Rear delt fly|d|Beginner|Hinge forward with a flat back holding light dumbbells;Raise your arms out to the sides;Lower slowly|Squeeze your shoulder blades together.',
'Rear delts|Prone T raise|b|Beginner|Lie face down with arms out to the sides;Lift your arms by squeezing your upper back;Hold 2 seconds and lower|Keep your neck relaxed.',
'Biceps|Dumbbell curl|d|Beginner|Stand with dumbbells at your sides, palms forward;Curl up keeping elbows by your ribs;Lower slowly|Do not swing your body.',
'Biceps|Towel isometric curl|b|Beginner|Stand on the middle of a towel holding both ends;Pull up while your feet press down;Hold for 20 to 30 seconds|Press harder for more resistance.',
'Triceps|Overhead triceps extension|d|Beginner|Hold one dumbbell overhead with both hands;Bend your elbows to lower it behind your head;Extend back to straight|Keep your elbows pointing forward.',
'Triceps|Bench dip|b|Beginner|Sit on a bench edge with hands beside your hips and slide forward;Bend your elbows to about 90 degrees;Press back up|Keep your back close to the bench.',
'Forearms|Wrist curl|d|Beginner|Rest your forearms on your thighs holding light dumbbells palms up;Curl your wrists upward;Lower slowly|Use light weights and high reps.',
'Forearms|Dead hang|b|Beginner|Grip a bar and lift your feet off the floor;Keep your shoulders slightly down;Hang for 20 to 45 seconds|Great for grip strength.',
'Abs|Dumbbell crunch|d|Intermediate|Lie on your back holding a dumbbell on your chest;Curl your shoulders off the floor;Lower slowly|Do not pull on your neck.',
'Abs|Plank|b|Beginner|Rest on your forearms and toes with elbows under shoulders;Keep a straight line from head to heels;Hold for 20 to 60 seconds|Do not let your hips sag.',
'Obliques|Dumbbell side bend|d|Beginner|Stand holding a dumbbell in one hand;Bend sideways toward the weight;Return upright then switch sides|Move slowly and sideways.',
'Obliques|Bicycle crunch|b|Intermediate|Lie back with hands behind your head and legs lifted;Bring one elbow to the opposite knee;Alternate sides smoothly|Twist through your ribs.',
'Traps|Dumbbell shrug|d|Beginner|Stand holding dumbbells at your sides;Lift your shoulders straight up toward your ears;Lower slowly|Do not roll your shoulders.',
'Traps|Prone Y raise|b|Beginner|Lie face down with arms overhead in a Y shape;Lift your arms by squeezing your upper back;Hold 2 seconds and lower|Keep your forehead near the floor.',
'Lats|Single-arm dumbbell row|d|Beginner|Place one hand and knee on a bench with a dumbbell in the other hand;Pull it toward your hip;Lower until your arm is straight|Do not twist your torso.',
'Lats|Pull-up|b|Advanced|Hang from a bar with an overhand grip;Pull your elbows down until your chin clears the bar;Lower fully|Use a band or a lat pulldown to build up.',
'Lower back|Dumbbell good morning|d|Intermediate|Hold a dumbbell against your chest;Push your hips back and lean forward with a flat back;Stand tall by driving your hips forward|Stop at a hamstring stretch.',
'Lower back|Superman|b|Beginner|Lie face down with arms extended forward;Lift your arms, chest and legs off the floor;Hold 2 seconds and lower|Look at the floor.',
'Glutes|Dumbbell glute bridge|d|Beginner|Lie on your back with a dumbbell on your hips;Drive through your heels to lift your hips;Squeeze at the top and lower|Hold the weight steady.',
'Glutes|Glute bridge|b|Beginner|Lie on your back with knees bent and feet flat;Lift your hips until your body is straight;Squeeze and lower|Do not over-arch your back.',
'Quads|Goblet squat|d|Beginner|Hold one dumbbell against your chest;Squat down keeping your chest tall;Drive up through your whole foot|Keep your heels flat.',
'Quads|Bodyweight squat|b|Beginner|Stand with feet shoulder-width apart;Sit your hips back and down until thighs are parallel;Stand up through your feet|Keep your knees over your toes.',
'Hamstrings|Romanian deadlift|d|Intermediate|Stand holding dumbbells in front of your thighs;Push your hips back sliding the weights down your legs;Stand by driving your hips forward|Keep your back flat.',
'Hamstrings|Single-leg Romanian deadlift|b|Intermediate|Stand on one leg with a soft knee;Hinge forward and extend the other leg back;Return to standing|Keep your hips level.',
'Calves|Dumbbell calf raise|d|Beginner|Stand holding a dumbbell in each hand;Rise onto your toes;Lower slowly|Use a step for more range.',
'Calves|Standing calf raise|b|Beginner|Stand with the balls of your feet on a step;Rise as high as you can;Lower below step level|Lower slowly.'

].map(function(s){var a=s.split('|');return{m:a[0],n:a[1],q:a[2],l:a[3],s:a[4].split(';'),t:a[5]}});

function r(x,y,w,h,k){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+k+'"/>'}
function e(x,y,a,b,t){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+(t?' transform="rotate('+t+' '+x+' '+y+')"':'')+'/>'}
function p(d){return '<path d="'+d+'"/>'}
function sy(s){return s+'<g transform="translate(200 0) scale(-1 1)">'+s+'</g>'}
function sx(k,s){return '<g transform="translate(100 0) scale('+k+' 1) translate(-100 0)">'+s+'</g>'}
var fo=sy(e(17,188,9,30,6)),ca=sy(e(80,372,13,44));
var S={front:{'Front delts':sy(e(42,82,12,17)),'Side delts':sy(e(28,92,9,15,8)),'Upper chest':sy(p('M99,64Q75,60 54,76Q70,92 99,90Z')),'Lower chest':sy(p('M99,92Q72,96 52,82Q50,104 66,114Q86,118 99,112Z')),Biceps:sy(e(24,120,11,26,6)),Forearms:fo,Abs:sy(r(87,120,12,16,4)+r(87,138,12,16,4)+r(87,156,12,16,4)+r(87,174,12,14,4)),Obliques:sy(p('M66,116Q58,150 74,190L85,186L85,122Q74,114 66,116Z')),Quads:sy(e(83,262,19,62,-3)),Calves:ca},
back:{Traps:sy(p('M99,50Q82,56 62,64Q80,92 99,134Z')),'Rear delts':sy(e(40,84,13,16)),Lats:sy(p('M54,92Q44,130 76,182L98,172L98,128Q76,126 54,92Z')),'Lower back':sy(p('M99,168L99,206L84,200Q84,180 99,168Z')),Triceps:sy(e(24,120,12,28,6)),Forearms:fo,Glutes:sy(e(86,228,18,22)),Hamstrings:sy(e(83,290,19,44,-3)),Calves:ca}};

var view='front',sex='m',eq='all',cg=null,mu=null,ex=0;
var fig=document.getElementById('fig'),dlg=document.getElementById('dlg'),tools=document.getElementById('tools');

function grp(m){for(var g in G)if(G[g].indexOf(m)>-1)return g}
function k(f){return f?.86:1}
function base(){var f=sex=='f',u=f?.86:1,l=f?1.1:1;return e(100,30,16,19)+p('M90,46L110,46L112,60L88,60Z')+sx(u,p('M62,58Q32,62 24,90L30,130Q50,170 78,200L122,200Q150,170 170,130L176,90Q168,62 138,58Z')+sy(e(24,120,12,28,6)+e(17,188,10,31,6)+e(12,224,8,10)))+sx(l,p('M78,196L122,196L130,232L70,232Z')+sy(e(83,262,20,62,-3)+e(80,372,14,45)+e(78,424,13,6)))}
function tf(g){if(sex!='f')return '';var s=(g=='Glutes'||g=='Legs')?1.1:.86;return 'translate(100 0) scale('+s+' 1) translate(-100 0)'}
function draw(){var s='<g class="base">'+base()+'</g>';
for(var m in S[view]){var g=grp(m);s+='<g data-m="'+m+'" style="--c:'+COL[g]+'" transform="'+tf(g)+'" class="'+(g==cg?'on':'')+'" tabindex="0" role="button" aria-label="'+g+'"><title>'+g+'</title>'+S[view][m]+'</g>'}
fig.innerHTML=s;
function sg(a,o){return '<div class="seg">'+o.map(function(x){return '<button data-k="'+a+'" data-v="'+x[0]+'" aria-pressed="'+(window[{s:'sex',q:'eq',v:'view'}[a]]==x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}
tools.innerHTML=sg('q',[['all','All'],['d','Dumbbell'],['b','No dumbbell']])+sg('v',[['front','Front'],['back','Back']])}

function list(m){return X.filter(function(x){return x.m==m&&(eq=='all'||x.q==eq)})}
function rx(x){var w={Beginner:'2 to 8',Intermediate:'5 to 15',Advanced:'10 to 25'},w0=sex=='f'?{Beginner:'2\u20135',Intermediate:'5\u201310',Advanced:'10\u201316'}:{Beginner:'5\u201310',Intermediate:'10\u201320',Advanced:'20\u201330'},s={Beginner:'3 \u00d7 10\u201312',Intermediate:'4 \u00d7 8\u201312',Advanced:'4 \u00d7 6\u201310'};
return (/plank|hang|isometric/i.test(x.n)?'3 \u00d7 20\u201345 sec hold':s[x.l]+' reps')+(x.q=='d'?' \u00b7 start with '+w[x.l]+' kg per dumbbell':'')}
function dl(){var h='<button class="x" data-x="1" aria-label="Close">\u00d7</button>';
if(!mu){h+='<h2>'+cg+'</h2><p class="meta">Which part do you want to train?</p><div class="parts" style="--c:'+COL[cg]+'">'+G[cg].map(function(m){return '<button data-m="'+m+'"><b>'+m+'</b><span>'+list(m).length+' exercises</span></button>'}).join('')+'</div>'}
else{var L=list(mu),x=L[ex]||L[0];h+=(G[cg].length>1?'<button class="back" data-b="1">\u2190 Other '+cg.toLowerCase()+' parts</button>':'')+'<h2>'+mu+'</h2><p class="meta"><b>What it does:</b> '+FN[mu]+'</p>';
if(!L.length)h+='<p class="meta">No exercises for this filter. Choose All.</p>';
else h+='<div class="chips">'+L.map(function(y,i){return '<button data-e="'+i+'" aria-pressed="'+(y===x)+'">'+y.n+'</button>'}).join('')+'</div><h3>'+x.n+'</h3><div class="meta">'+(x.q=='d'?'Dumbbells':'No dumbbells')+' \u00b7 '+x.l+'</div><ol>'+x.s.map(function(s){return '<li>'+s+'.</li>'}).join('')+'</ol><div class="rx"><b>Suggested start:</b> '+rx(x)+'</div><div class="tip"><b>Tip:</b> '+x.t+'</div>'}
dlg.innerHTML=h}
function open(g,m){cg=g;mu=m||(G[g].length==1?G[g][0]:null);ex=0;if(!G[g].some(function(n){return S[view][n]}))view=S.front[G[g][0]]?'front':'back';draw();dl();dlg.showModal()}

var FG={Chest:'Pushes your arms forward and up, as in a push-up.',Shoulders:'Lifts your arms in every direction and keeps the joint steady.',Arms:'Bend and straighten your elbows and control your grip.',Core:'Brace your trunk, protect your spine and let you twist and bend.',Back:'Pulls your arms and shoulders back and keeps you upright.',Glutes:'Extend your hips so you can stand, climb and push off the ground.',Legs:'Straighten and bend your knees, carry your weight and move you forward.'};
function list(g){return X.filter(function(x){return grp(x.m)==g&&(eq=='all'||x.q==eq)})}
function dl(){var L=list(cg),x=L[ex]||L[0],h='<button class="x" data-x="1" aria-label="Close">×</button><h2>'+cg+'</h2><p class="meta">'+FG[cg]+'</p>';
if(!L.length)h+='<p class="meta">No exercises for this filter. Choose All.</p>';
else h+='<div class="chips">'+L.map(function(y,i){return '<button data-e="'+i+'" aria-pressed="'+(y===x)+'">'+y.n+'</button>'}).join('')+'</div><h3>'+x.n+'</h3><div class="meta">'+(x.q=='d'?'Dumbbells':'No dumbbells')+' · '+x.l+'</div><ol>'+x.s.map(function(s){return '<li>'+s+'.</li>'}).join('')+'</ol><div class="rx"><b>Suggested start:</b> '+rx(x)+'</div><div class="tip"><b>Tip:</b> '+x.t+'</div>';
dlg.innerHTML=h}
function open(g){cg=g;mu=null;ex=0;if(!G[g].some(function(n){return S[view][n]}))view=S.front[G[g][0]]?'front':'back';draw();dl();dlg.showModal()}
fig.onclick=function(a){var n=a.target.closest('[data-m]');if(n)open(grp(n.getAttribute('data-m')))};
fig.onkeydown=function(a){var n=a.target.closest&&a.target.closest('[data-m]');if(n&&(a.key=='Enter'||a.key==' ')){a.preventDefault();open(grp(n.getAttribute('data-m')))}};
tools.onclick=function(a){var b=a.target.closest('button');if(!b)return;var v=b.dataset.v;if(b.dataset.k=='q')eq=v;else view=v;draw()};
dlg.onclick=function(a){if(a.target===dlg){dlg.close();return}var b=a.target.closest('button');if(!b)return;
if(b.dataset.x){dlg.close();return}
if(b.dataset.m){mu=b.dataset.m;ex=0;if(!S[view][mu])view=S.front[mu]?'front':'back';draw();dl();return}
if(b.dataset.b){mu=null;dl();return}
if(b.dataset.e!==undefined){ex=+b.dataset.e;dl()}};
dlg.onclose=function(){cg=null;draw()};
draw();