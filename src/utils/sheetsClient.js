/* simplified wrapper */
class SheetsClient {
  constructor() { 
    this.maxRetries = 2; 
    this.timeout = 15000; 
  }
  
  async request(action, data = {}) {
    const url = await window.getWebAppUrl();
    // try JSON POST first
    try { 
      return await this._postJson(url, { action, ...data }); 
    } catch (err) {
      // fallback to form-encoded (avoids preflight sometimes)
      return await this._postForm(url, { action, ...data });
    }
  }
  
  async _postJson(url, payload) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), this.timeout);
    const resp = await fetch(url, { 
      method: 'POST', 
      headers: { 'Content-Type':'application/json' }, 
      body: JSON.stringify(payload), 
      signal: controller.signal 
    });
    clearTimeout(id);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  }
  
  async _postForm(url, payload) {
    const body = new URLSearchParams();
    Object.entries(payload).forEach(([k,v]) => body.append(k, typeof v==='object' ? JSON.stringify(v) : v));
    const resp = await fetch(url, { method: 'POST', body });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  }
}

// Global instance
window.sheetsClient = new SheetsClient();