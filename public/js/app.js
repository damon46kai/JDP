
const toolWall = document.getElementById('toolWall');

// 加载所有工具
async function loadTools() {
  try {
    const res = await fetch('/api/tools');

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const tools = await res.json();
    renderTools(tools);
  } catch (error) {
    console.error('Failed to load tools:', error);
    toolWall.textContent = 'Failed to load tools. Please try again.';
  }
}

// 渲染工具墙
function renderTools(tools) {
  toolWall.innerHTML = '';

  tools.forEach(tool => {
    const div = document.createElement('div');
    div.className = 'tool-card';

    div.innerHTML = `
      <h3>${tool.name}</h3>
      <a href="${tool.url}" target="_blank" rel="noopener noreferrer">
        ${tool.url}
      </a>
      <div class="category">${tool.category || '未分类'}</div>
      <p>${tool.desc || ''}</p>
      <div class="actions">
        <button class="delete-btn">Delete</button>
      </div>
    `;

    div.querySelector('.delete-btn').addEventListener('click', () => {
      deleteTool(tool._id);
    });

    toolWall.appendChild(div);
  });
}

// 添加工具
async function addTool() {
  try {
    const name = document.getElementById('name').value.trim();
    const url = document.getElementById('url').value.trim();
    const category = document.getElementById('category').value;
    const desc = document.getElementById('desc').value.trim();

    const res = await fetch('/api/tools', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, url, category, desc })
    });

    if (!res.ok) throw new Error('Failed to add tool');

    document.querySelectorAll('.form-card input, .form-card textarea')
      .forEach(i => i.value = '');

    await loadTools();
  } catch (error) {
    console.error(error);
    alert('Failed to add tool');
  }
}

// 删除工具
async function deleteTool(id) {
  try {
    const res = await fetch(`/api/tools/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });

    if (!res.ok) throw new Error('Failed to delete tool');

    await loadTools();
  } catch (error) {
    console.error(error);
    alert('Failed to delete tool');
  }
}

// 初始化
loadTools();
