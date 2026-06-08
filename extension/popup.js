// Popup script for Fake Data Extension

document.addEventListener('DOMContentLoaded', () => {
  // Fill entire form button
  document.getElementById('fillFormBtn').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'fillEntireForm'
      });
      window.close();
    });
  });

  // Fill focused field button
  document.getElementById('fillFieldBtn').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'fillFocusedField'
      });
      window.close();
    });
  });

  // Generator buttons
  const generatorButtons = document.querySelectorAll('.generator-btn');
  generatorButtons.forEach(button => {
    button.addEventListener('click', () => {
      const type = button.getAttribute('data-type');
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'fillField',
          generator: type
        });
        window.close();
      });
    });
  });

  // Recent emails history
  const RECENT_EMAILS_KEY = 'recentEmails';
  const listEl = document.getElementById('recentEmails');

  function renderRecentEmails(emails) {
    listEl.innerHTML = '';

    if (!emails || emails.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'recent-emails-empty';
      empty.textContent = 'No emails generated yet';
      listEl.appendChild(empty);
      return;
    }

    emails.forEach(item => {
      const li = document.createElement('li');
      li.className = 'recent-email';
      li.title = 'Click to copy';

      const text = document.createElement('span');
      text.className = 'recent-email-text';
      text.textContent = item.email;

      const copyHint = document.createElement('span');
      copyHint.className = 'recent-email-copy';
      copyHint.textContent = 'Copy';

      li.appendChild(text);
      li.appendChild(copyHint);

      li.addEventListener('click', () => {
        navigator.clipboard.writeText(item.email).then(() => {
          copyHint.textContent = 'Copied!';
          setTimeout(() => { copyHint.textContent = 'Copy'; }, 1200);
        }).catch(() => {
          copyHint.textContent = 'Failed';
        });
      });

      listEl.appendChild(li);
    });
  }

  // Load existing history
  chrome.storage.local.get(RECENT_EMAILS_KEY, (result) => {
    renderRecentEmails(result[RECENT_EMAILS_KEY]);
  });

  // Live-update if an email is generated while the popup is open
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes[RECENT_EMAILS_KEY]) {
      renderRecentEmails(changes[RECENT_EMAILS_KEY].newValue);
    }
  });

  // Clear history
  document.getElementById('clearEmailsBtn').addEventListener('click', () => {
    chrome.storage.local.set({ [RECENT_EMAILS_KEY]: [] }, () => {
      renderRecentEmails([]);
    });
  });
});
