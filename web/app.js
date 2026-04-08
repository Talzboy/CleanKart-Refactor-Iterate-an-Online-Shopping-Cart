const runBtn = document.getElementById('runBtn');
const output = document.getElementById('output');

async function runIterations() {
  runBtn.disabled = true;
  output.innerHTML = '<span class="status">Running...</span>';

  try {
    const response = await fetch('/api/run');
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || 'Unknown server error');
    }

    output.textContent = payload.output;
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  } finally {
    runBtn.disabled = false;
  }
}

runBtn.addEventListener('click', runIterations);
