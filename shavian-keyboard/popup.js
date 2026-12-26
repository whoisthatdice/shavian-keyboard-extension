const shavianChars = [
  { char: '𐑐', name: 'Peep' },    { char: '𐑑', name: 'Tot' },
  { char: '𐑒', name: 'Kick' },    { char: '𐑓', name: 'Fee' },
  { char: '𐑔', name: 'Thigh' },   { char: '𐑕', name: 'So' },
  { char: '𐑖', name: 'Sure' },    { char: '𐑗', name: 'Church' },
  { char: '𐑘', name: 'Yea' },     { char: '𐑙', name: 'Hung' },
  { char: '𐑚', name: 'Bib' },     { char: '𐑛', name: 'Dead' },
  { char: '𐑜', name: 'Gag' },     { char: '𐑝', name: 'Vow' },
  { char: '𐑞', name: 'They' },    { char: '𐑟', name: 'Zoo' },
  { char: '𐑠', name: 'Measure' }, { char: '𐑡', name: 'Judge' },
  { char: '𐑢', name: 'Woe' },     { char: '𐑣', name: 'Ha-ha' },
  { char: '𐑤', name: 'Loll' },    { char: '𐑥', name: 'Mime' },
  { char: '𐑦', name: 'If' },      { char: '𐑧', name: 'Egg' },
  { char: '𐑨', name: 'Ash' },     { char: '𐑩', name: 'Ado' },
  { char: '𐑪', name: 'On' },      { char: '𐑫', name: 'Wool' },
  { char: '𐑬', name: 'Out' },     { char: '𐑭', name: 'Ah' },
  { char: '𐑮', name: 'Roar' },    { char: '𐑯', name: 'Nun' },
  { char: '𐑰', name: 'Eat' },     { char: '𐑱', name: 'Age' },
  { char: '𐑲', name: 'Ice' },     { char: '𐑳', name: 'Up' },
  { char: '𐑴', name: 'Oak' },     { char: '𐑵', name: 'Ooze' },
  { char: '𐑶', name: 'Oil' },     { char: '𐑷', name: 'Awe' },
  { char: '𐑸', name: 'Are' },     { char: '𐑹', name: 'Or' },
  { char: '𐑺', name: 'Air' },     { char: '𐑻', name: 'Err' },
  { char: '𐑼', name: 'Array' },   { char: '𐑽', name: 'Ear' },
  { char: '𐑾', name: 'Ian' },     { char: '𐑿', name: 'Yew' }
];

const output = document.getElementById('output');
const keyboard = document.getElementById('keyboard');
const copyBtn = document.getElementById('copy-btn');

shavianChars.forEach(({ char, name }) => {
  const btn = document.createElement('button');
  btn.className = 'key';
  btn.textContent = char;
  btn.title = name;
  btn.addEventListener('click', () => insertAtCursor(char));
  keyboard.appendChild(btn);
});

function insertAtCursor(text) {
  const start = output.selectionStart;
  const end = output.selectionEnd;
  output.value = output.value.substring(0, start) + text + output.value.substring(end);
  output.selectionStart = output.selectionEnd = start + text.length;
  output.focus();
}

document.getElementById('space-btn').addEventListener('click', () => insertAtCursor(' '));

document.getElementById('backspace-btn').addEventListener('click', () => {
  const start = output.selectionStart;
  const end = output.selectionEnd;
  if (start === end && start > 0) {
    const before = Array.from(output.value.substring(0, start));
    before.pop();
    const newBefore = before.join('');
    output.value = newBefore + output.value.substring(end);
    output.selectionStart = output.selectionEnd = newBefore.length;
  } else {
    output.value = output.value.substring(0, start) + output.value.substring(end);
    output.selectionStart = output.selectionEnd = start;
  }
  output.focus();
});

document.getElementById('clear-btn').addEventListener('click', () => {
  output.value = '';
  output.focus();
});

copyBtn.addEventListener('click', async () => {
  if (!output.value) return;
  await navigator.clipboard.writeText(output.value);
  const originalText = copyBtn.textContent;
  copyBtn.textContent = 'Copied!';
  setTimeout(() => (copyBtn.textContent = originalText), 1200);
});
