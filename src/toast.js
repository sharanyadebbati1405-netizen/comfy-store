// small notification shown at the bottom of the screen
const toast = document.createElement('div');
toast.className = 'toast';
toast.setAttribute('role', 'status');
document.body.appendChild(toast);

let timeout;

const showToast = (message, type = 'success') => {
  const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
  toast.innerHTML = `<i class="fas ${icon}"></i><span></span>`;
  toast.querySelector('span').textContent = message;
  toast.className = `toast ${type} show`;
  clearTimeout(timeout);
  timeout = setTimeout(() => toast.classList.remove('show'), 3000);
};

export default showToast;
