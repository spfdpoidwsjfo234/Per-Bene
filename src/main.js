// demo/src/main.js
import { SimpleRouter } from './router.js';
import { views } from './views/index.js';

new SimpleRouter(views);

// Desplazamiento suave opcional para anclas en la página que no son enlaces del router
document.addEventListener('click', (e) => {
	const link = e.target.closest('a[href^="#"]');
	if (!link) return;
	const href = link.getAttribute('href');
	if (href.startsWith('#/')) return; // enlace del router
	const target = document.querySelector(href);
	if (target) {
		e.preventDefault();
		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
});

// Welcome modal functionality
document.addEventListener('DOMContentLoaded', () => {
	const modal = document.getElementById('welcome-modal');
	const closeButton = document.getElementById('close-modal');
	
	if (modal && closeButton) {
		// Close modal on button click
		closeButton.addEventListener('click', () => {
			modal.classList.add('modal-closing');
			setTimeout(() => {
				modal.style.display = 'none';
			}, 300);
		});
		
		// Close modal on escape key
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && modal.style.display !== 'none') {
				closeButton.click();
			}
		});
		
		// Close modal on backdrop click
		modal.addEventListener('click', (e) => {
			if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
				closeButton.click();
			}
		});
	}
});