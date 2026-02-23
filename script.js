// ========== DOM ELEMENTS ==========
const inputText = document.getElementById('inputText');
const charCount = document.getElementById('charCount');
const algoSelect = document.getElementById('algoSelect');
const generateTitle = document.getElementById('generateTitle');
const hashDisplay = document.getElementById('hashDisplay');
const hashHint = document.getElementById('hashHint');
const copyBtn = document.getElementById('copyBtn');
const copyIcon = document.getElementById('copyIcon');
const copyText = document.getElementById('copyText');
const statBits = document.getElementById('statBits');
const statHex = document.getElementById('statHex');
const statBytes = document.getElementById('statBytes');
const statInput = document.getElementById('statInput');
const binaryContent = document.getElementById('binaryContent');
const explanationSection = document.getElementById('explanationSection');
const accordionToggle = document.getElementById('accordionToggle');
const accordionIcon = document.getElementById('accordionIcon');
const accordionBody = document.getElementById('accordionBody');
const explanationContent = document.getElementById('explanationContent');
const themeToggle = document.getElementById('themeToggle');
const lampBulb = document.getElementById('lampBulb');
let currentHash = '';
// ========== THEME TOGGLE ==========
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  lampBulb.classList.toggle('active');
});
// ========== CHARACTER COUNTER ==========
inputText.addEventListener('input', () => {
  charCount.textContent = inputText.value.length;
  updateBinary();
});
// ========== BINARY REPRESENTATION ==========
function updateBinary() {
  const text = inputText.value;
  if (!text) {
    binaryContent.textContent = 'Binary representation will appear here after text input.';
    return;
  }
  let html = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    const bin = code.toString(2).padStart(8, '0');
    html += `<span class="binary-char"><span class="binary-char-label">'${ch === ' ' ? '␣' : ch}'</span>${bin}</span>`;
  }
  binaryContent.innerHTML = html;
}
// ========== GENERATE HASH ==========
generateTitle.addEventListener('click', async () => {
  const text = inputText.value;
  const algo = algoSelect.value;
  if (!text) {
    shakeElement(inputText);
    return;
  }
  if (!algo) {
    shakeElement(algoSelect);
    return;
  }
  let hash;
  if (algo === 'MD5') {
    hash = md5(text);
  } else {
    hash = await cryptoHash(text, algo);
  }
  currentHash = hash;
  generateTitle.textContent = 'Generated Hash';
  // Display hash blocks
  const chunks = hash.match(/.{1,8}/g) || [];
  hashDisplay.innerHTML = chunks.map(c => `<span class="dash-block hash-block">${c}</span>`).join('');
  hashHint.textContent = `${hash.length} hex characters`;
  // Show copy button
  copyBtn.classList.remove('hidden');
  // Stats
  const bitLength = algo === 'MD5' ? 128 : algo === 'SHA-1' ? 160 : 256;
  statBits.textContent = bitLength;
  statHex.textContent = hash.length;
  statBytes.textContent = bitLength / 8;
  statInput.textContent = text.length;
  // Explanation
  explanationSection.classList.remove('hidden');
  explanationContent.innerHTML = getExplanation(algo);
});
function shakeElement(el) {
  el.style.outline = '2px solid #ff4444';
  setTimeout(() => { el.style.outline = ''; }, 800);
}
// ========== COPY ==========
copyBtn.addEventListener('click', () => {
  if (!currentHash) return;
  navigator.clipboard.writeText(currentHash).then(() => {
    copyIcon.textContent = '✅';
    copyText.textContent = 'Copied!';
    setTimeout(() => {
      copyIcon.textContent = '📋';
      copyText.textContent = 'Copy';
    }, 2000);
  });
});
// ========== ACCORDION ==========
accordionToggle.addEventListener('click', () => {
  accordionBody.classList.toggle('open');
  accordionIcon.classList.toggle('open');
});
// ========== WEB CRYPTO (SHA-1, SHA-256) ==========
async function cryptoHash(message, algo) {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest(algo, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
// ========== MD5 IMPLEMENTATION ==========
function md5(string) {
  function md5cycle(x, k) {
    let a = x[0], b = x[1], c = x[2], d = x[3];
    a = ff(a, b, c, d, k[0], 7, -680876936);
    d = ff(d, a, b, c, k[1], 12, -389564586);
    c = ff(c, d, a, b, k[2], 17, 606105819);
    b = ff(b, c, d, a, k[3], 22, -1044525330);
    a = ff(a, b, c, d, k[4], 7, -176418897);
    d = ff(d, a, b, c, k[5], 12, 1200080426);
    c = ff(c, d, a, b, k[6], 17, -1473231341);
    b = ff(b, c, d, a, k[7], 22, -45705983);
    a = ff(a, b, c, d, k[8], 7, 1770035416);
    d = ff(d, a, b, c, k[9], 12, -1958414417);
    c = ff(c, d, a, b, k[10], 17, -42063);
    b = ff(b, c, d, a, k[11], 22, -1990404162);
    a = ff(a, b, c, d, k[12], 7, 1804603682);
    d = ff(d, a, b, c, k[13], 12, -40341101);
    c = ff(c, d, a, b, k[14], 17, -1502002290);
    b = ff(b, c, d, a, k[15], 22, 1236535329);
    a = gg(a, b, c, d, k[1], 5, -165796510);
    d = gg(d, a, b, c, k[6], 9, -1069501632);
    c = gg(c, d, a, b, k[11], 14, 643717713);
    b = gg(b, c, d, a, k[0], 20, -373897302);
    a = gg(a, b, c, d, k[5], 5, -701558691);
    d = gg(d, a, b, c, k[10], 9, 38016083);
    c = gg(c, d, a, b, k[15], 14, -660478335);
    b = gg(b, c, d, a, k[4], 20, -405537848);
    a = gg(a, b, c, d, k[9], 5, 568446438);
    d = gg(d, a, b, c, k[14], 9, -1019803690);
    c = gg(c, d, a, b, k[3], 14, -187363961);
    b = gg(b, c, d, a, k[8], 20, 1163531501);
    a = gg(a, b, c, d, k[13], 5, -1444681467);
    d = gg(d, a, b, c, k[2], 9, -51403784);
    c = gg(c, d, a, b, k[7], 14, 1735328473);
    b = gg(b, c, d, a, k[12], 20, -1926607734);
    a = hh(a, b, c, d, k[5], 4, -378558);
    d = hh(d, a, b, c, k[8], 11, -2022574463);
    c = hh(c, d, a, b, k[11], 16, 1839030562);
    b = hh(b, c, d, a, k[14], 23, -35309556);
    a = hh(a, b, c, d, k[1], 4, -1530992060);
    d = hh(d, a, b, c, k[4], 11, 1272893353);
    c = hh(c, d, a, b, k[7], 16, -155497632);
    b = hh(b, c, d, a, k[10], 23, -1094730640);
    a = hh(a, b, c, d, k[13], 4, 681279174);
    d = hh(d, a, b, c, k[0], 11, -358537222);
    c = hh(c, d, a, b, k[3], 16, -722521979);
    b = hh(b, c, d, a, k[6], 23, 76029189);
    a = hh(a, b, c, d, k[9], 4, -640364487);
    d = hh(d, a, b, c, k[12], 11, -421815835);
    c = hh(c, d, a, b, k[15], 16, 530742520);
    b = hh(b, c, d, a, k[2], 23, -995338651);
    a = ii(a, b, c, d, k[0], 6, -198630844);
    d = ii(d, a, b, c, k[7], 10, 1126891415);
    c = ii(c, d, a, b, k[14], 15, -1416354905);
    b = ii(b, c, d, a, k[5], 21, -57434055);
    a = ii(a, b, c, d, k[12], 6, 1700485571);
    d = ii(d, a, b, c, k[3], 10, -1894986606);
    c = ii(c, d, a, b, k[10], 15, -1051523);
    b = ii(b, c, d, a, k[1], 21, -2054922799);
    a = ii(a, b, c, d, k[8], 6, 1873313359);
    d = ii(d, a, b, c, k[15], 10, -30611744);
    c = ii(c, d, a, b, k[6], 15, -1560198380);
    b = ii(b, c, d, a, k[13], 21, 1309151649);
    a = ii(a, b, c, d, k[4], 6, -145523070);
    d = ii(d, a, b, c, k[11], 10, -1120210379);
    c = ii(c, d, a, b, k[2], 15, 718787259);
    b = ii(b, c, d, a, k[9], 21, -343485551);
    x[0] = add32(a, x[0]);
    x[1] = add32(b, x[1]);
    x[2] = add32(c, x[2]);
    x[3] = add32(d, x[3]);
  }
  function cmn(q, a, b, x, s, t) {
    a = add32(add32(a, q), add32(x, t));
    return add32((a << s) | (a >>> (32 - s)), b);
  }
  function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
  function md5blk(s) {
    const md5blks = [];
    for (let i = 0; i < 64; i += 4) {
      md5blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
    }
    return md5blks;
  }
  function add32(a, b) {
    return (a + b) & 0xFFFFFFFF;
  }
  function rhex(n) {
    const hex_chr = '0123456789abcdef';
    let s = '';
    for (let j = 0; j < 4; j++) {
      s += hex_chr.charAt((n >> (j * 8 + 4)) & 0x0F) + hex_chr.charAt((n >> (j * 8)) & 0x0F);
    }
    return s;
  }
  function hex(x) {
    return x.map(rhex).join('');
  }
  let n = string.length;
  let state = [1732584193, -271733879, -1732584194, 271733878];
  let i;
  for (i = 64; i <= n; i += 64) {
    md5cycle(state, md5blk(string.substring(i - 64, i)));
  }
  string = string.substring(i - 64);
  const tail = new Array(16).fill(0);
  for (i = 0; i < string.length; i++) {
    tail[i >> 2] |= string.charCodeAt(i) << ((i % 4) << 3);
  }
  tail[i >> 2] |= 0x80 << ((i % 4) << 3);
  if (i > 55) {
    md5cycle(state, tail);
    tail.fill(0);
  }
  tail[14] = n * 8;
  md5cycle(state, tail);
  return hex(state);
}
// ========== ALGORITHM EXPLANATIONS ==========
function getExplanation(algo) {
  const info = {
    'MD5': {
      name: 'MD5 (Message Digest 5)',
      bits: '128-bit',
      security: '⚠️ Weak — Not recommended for security',
      desc: 'MD5 produces a 128-bit hash value. It was widely used for checksums and data integrity but is now considered cryptographically broken due to collision vulnerabilities.'
    },
    'SHA-1': {
      name: 'SHA-1 (Secure Hash Algorithm 1)',
      bits: '160-bit',
      security: '⚠️ Deprecated — Collision attacks demonstrated',
      desc: 'SHA-1 produces a 160-bit hash. It was once the standard for SSL certificates and digital signatures, but practical collision attacks have been demonstrated (SHAttered, 2017).'
    },
    'SHA-256': {
      name: 'SHA-256 (Secure Hash Algorithm 256)',
      bits: '256-bit',
      security: '✅ Strong — Currently secure',
      desc: 'SHA-256 is part of the SHA-2 family and produces a 256-bit hash. It is widely used in blockchain, TLS, and digital signatures. No practical attacks are known.'
    }
  };
  const i = info[algo];
  return `
    <p class="explanation-item"><strong>Algorithm:</strong> ${i.name}</p>
    <p class="explanation-item"><strong>Bit Length:</strong> ${i.bits}</p>
    <p class="explanation-item"><strong>Security Level:</strong> ${i.security}</p>
    <p class="explanation-item"><strong>Explanation:</strong> ${i.desc}</p>
  `;
}