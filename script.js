const resumeBtn = document.getElementById('resumeBtn');
const biodataBtn = document.getElementById('biodataBtn');
const switchWrap = document.querySelector('.switch-wrap');
const resumeContent = document.getElementById('resumeContent');
const biodataContent = document.getElementById('biodataContent');
const panelTitle = document.getElementById('panelTitle');
const panelLabel = document.getElementById('panelLabel');
const downloadLink = document.getElementById('downloadLink');

function showDocument(type) {
  const isResume = type === 'resume';
  resumeContent.classList.toggle('hidden', !isResume);
  biodataContent.classList.toggle('hidden', isResume);
  resumeBtn.classList.toggle('active', isResume);
  biodataBtn.classList.toggle('active', !isResume);
  resumeBtn.setAttribute('aria-pressed', String(isResume));
  biodataBtn.setAttribute('aria-pressed', String(!isResume));
  switchWrap.classList.toggle('bio', !isResume);
  panelTitle.textContent = isResume ? 'Resume' : 'Biodata';
  panelLabel.textContent = isResume ? 'PROFESSIONAL PROFILE' : 'PERSONAL PROFILE';
  downloadLink.href = isResume
    ? 'assets/Vinayak-S-Chabbi-Resume.pdf'
    : 'assets/Vinayak-S-Chabbi-Bio-data.pdf';
  downloadLink.setAttribute('download', isResume
    ? 'Vinayak-S-Chabbi-Resume.pdf'
    : 'Vinayak-S-Chabbi-Bio-data.pdf');
}

resumeBtn.addEventListener('click', () => showDocument('resume'));
biodataBtn.addEventListener('click', () => showDocument('biodata'));
document.getElementById('year').textContent = new Date().getFullYear();
