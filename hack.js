// ============ MATRIX RAIN ============
const canvas = document.createElement('canvas');
document.getElementById('matrix').appendChild(canvas);
const ctx = canvas.getContext('2d');
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize(); addEventListener('resize', resize);

const chars = 'アァカサタナハマヤラワ0123456789ABCDEF<>{}[]/\\|=+*'.split('');
const fontSize = 16;
let drops = Array(Math.floor(innerWidth / fontSize)).fill(1);

setInterval(() => {
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0f0';
  ctx.font = fontSize + 'px monospace';
  drops.forEach((y, i) => {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, y * fontSize);
    if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}, 45);

// ============ TERMINAL ============
const term = document.getElementById('terminal');
function print(s) {
  term.textContent += s + '\n';
  term.scrollTop = term.scrollHeight;
}
function typeOut(lines, done) {
  let i = 0;
  (function next() {
    if (i >= lines.length) return done && done();
    print(lines[i++]);
    setTimeout(next, 120 + Math.random() * 200);
  })();
}

const boot = [
  '[BOOT] CYBERDECK OS v3.1.4 loading...',
  '[OK]   kernel modules: tcp_hijack, arp_poison, l33t_speak',
  '[OK]   bypassing firewall.................. DONE',
  '[OK]   spoofing MAC address................ DONE',
  '[OK]   connected via 7 proxies (Iceland -> Tor)',
  '> ready. type a command or press a button.',
  ''
];
typeOut(boot);

document.getElementById('cmd').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const v = e.target.value.trim();
  e.target.value = '';
  print('root@deck:~# ' + v);
  const r = {
    help:   'commands: hack, nuke, trace, ls, cat secrets.txt, sudo rm -rf /',
    ls:     'passwords.txt  bitcoin.wallet  nuclear_codes.zip  cat.gif',
    hack:   'initiating intrusion vector...',
    whoami: 'r00t (obviously)',
  }[v] || `bash: ${v}: command not found (try 'help')`;
  print(r);
  if (v === 'hack') hack();
  if (v === 'sudo rm -rf /') nuke();
});

// ============ ACTIONS ============
function hack() {
  const ip = () => Array.from({length:4},()=>Math.floor(Math.random()*255)).join('.');
  typeOut([
    '> exploiting CVE-2024-' + Math.floor(Math.random()*9999),
    '> target: ' + ip() + ':22',
    '> brute-forcing root password...',
    '> [#####.....] 50%',
    '> [##########] 100% PWNED',
    '> uploading rootkit... done.',
    '> ACCESS GRANTED. you are now god.',
    ''
  ]);
}

function trace() {
  typeOut([
    '> tracing target...',
    '> hop 1: 10.0.0.1 (your router, lol)',
    '> hop 2: 192.168.1.1',
    '> hop 3: ███.███.███.███ [REDACTED]',
    '> hop 4: pentagon.mil',
    '> TARGET LOCATED: 1600 Pennsylvania Ave',
    ''
  ]);
}

function nuke() {
  document.body.style.animation = 'shake 0.1s infinite';
  let n = 0;
  const iv = setInterval(() => {
    print('DELETING /' + ['etc','bin','usr','var','home','sys'][n%6] + '/' + Math.random().toString(36).slice(2));
    if (++n > 30) {
      clearInterval(iv);
      print('');
      print('!!! MAINFRAME OBLITERATED !!!');
      print('jk lol nothing happened');
      document.body.style.animation = '';
    }
  }, 60);
}

// ============ VISITOR COUNTER ============
let c = 1337;
setInterval(() => {
  c += Math.floor(Math.random()*3);
  document.getElementById('counter').textContent =
    String(c).padStart(8,'0');
}, 800);

// ============ KONAMI / RANDOM POPUP ============
setTimeout(() => {
  if (confirm('!!! YOUR COMPUTER HAS 47 VIRUSES !!!\n\nclick OK to remove (definitely not a trap)')) {
    alert('lol gotcha. welcome to the underground 😎');
  }
}, 4000);
