export default function decorate(container, data = {}) {
  console.log('hero.js executed');

  const block = document.createElement('div');
  block.innerHTML = `
    <h2 style="color:red; text-align:center;">${data.heading || 'Hero Heading'}</h2>
    <p style="text-align:center;">${data.body || 'Hero block content'}</p>
  `;
  block.style.margin = '20px 0';
  container.appendChild(block);
}
