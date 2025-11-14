function checkDate() {
  const input = document.getElementById('birthday-input').value;
  if (input === '15/11') {
    document.getElementById('landing').classList.add('hidden');
    document.getElementById('surprise').classList.remove('hidden');
  } else {
    alert('Oops! Try again. Hint: Your special day. 💕');
  }
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

function backToMenu() {
  document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
}

function blowCandles() {
  document.getElementById('flame').style.display = 'none';
  document.getElementById('cake-message').innerText = 'Candles blown out! Happy Birthday HONEYYYYYYYYYYYYYYYYYYYYYYYY! 🎉';
}