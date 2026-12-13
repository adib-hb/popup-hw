const menuBtn = document.querySelector('nav button');
const sidebar = document.querySelector('.sidebar');
const sidebarCloseBtn = document.querySelector('.sidebarHeader button');

function openSidebar() {
  sidebar.classList.add('open');
}

function closeSidebar() {
  sidebar.classList.remove('open');
}

menuBtn.addEventListener('click', openSidebar);
sidebarCloseBtn.addEventListener('click', closeSidebar);

sidebar.addEventListener('click', (e) => {
  if (e.target === sidebar) closeSidebar();
});

const modal = document.getElementById('popupModal');
const closeBtn = document.getElementById('closeBtn');
const actionBtn = document.getElementById('actionBtn');

function openModal() {
  modal.classList.add('active');
}

function closeModal() {
  modal.classList.remove('active');
}

closeBtn.addEventListener('click', closeModal);
actionBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

openModal();

window.addEventListener('keyup', (e) => {
  if (e.key === 'Escape') {
    closeSidebar();
    closeModal();
  }
});
