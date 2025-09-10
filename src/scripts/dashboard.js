console.log('dashboard.js loaded');

document.addEventListener('DOMContentLoaded', function() {
  var loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      if (username === 'admin' && password === 'password123') {
        document.getElementById('login-overlay').style.display = 'none';
        console.log('Login successful, overlay hidden');
      } else {
        alert('Invalid username or password!');
      }
    });
  } else {
    console.log('Login form not found');
  }
});

const chatBox = document.getElementById('chat-box');
const alertBox = document.getElementById('alert-box');
const totalButton = document.getElementById('total-button');
const normalButton = document.getElementById('normal-button');
const threatsButton = document.getElementById('threats-button');
const falsePositiveButton = document.getElementById('false-positive-button');

totalButton.addEventListener('click', () => {
    fetchData('total');
});

normalButton.addEventListener('click', () => {
    fetchData('normal');
});

threatsButton.addEventListener('click', () => {
    fetchData('threats');
});

falsePositiveButton.addEventListener('click', () => {
    fetchData('false_positive');
});

function fetchData(type) {
    // Fetch data from ClickHouse database based on the type
    fetch(`/api/data?type=${type}`)
        .then(response => response.json())
        .then(data => {
            updateAlertBox(data.alerts);
            updateChatBox(data.chatMessages);
        })
        .catch(error => console.error('Error fetching data:', error));
}

function updateAlertBox(alerts) {
    alertBox.innerHTML = '';
    alerts.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item';
        alertItem.textContent = alert.message;
        alertBox.appendChild(alertItem);
    });
}

function updateChatBox(messages) {
    chatBox.innerHTML = '';
    messages.forEach(message => {
        const messageItem = document.createElement('div');
        messageItem.className = 'chat-message';
        messageItem.textContent = message;
        chatBox.appendChild(messageItem);
    });
}