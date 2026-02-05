export default function decorate(container, data = {}) {
  console.log('hello.js executed');

  const block = document.createElement('div');
  block.innerHTML = `
    <h2 style="color:blue; text-align:center;">${data.heading || 'Default Heading'}</h2>
    <p style="text-align:center;">${data.body || 'Default body text'}</p>
  `;
  block.style.margin = '20px 0';
  container.appendChild(block);
}
