
export function illumia_out_of_memory(mb, asked) {
    console.error('illumia: out of memory at ' + mb + ' MB, asking ' + asked + ' KB more');
    if (!document.body || document.getElementById('illumia-out-of-memory')) return;
    const page = document.createElement('div');
    page.id = 'illumia-out-of-memory';
    page.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;background:#1e1e1e;color:#e6e6ed;font:16px sans-serif;text-align:center';
    const say = document.createElement('div');
    say.textContent = 'Illumia ran out of memory: this browser gives it no more than ' + mb + ' MB, and what was open needs more.';
    const again = document.createElement('button');
    again.textContent = 'Reload';
    again.style.cssText = 'font:16px sans-serif;padding:10px 24px;border:0;border-radius:6px;background:#0a84ff;color:#fff';
    again.onclick = () => location.reload();
    page.append(say, again);
    document.body.append(page);
}