
const KeyStore = {
  _NS: 'lavinova_keys',
  _load(){
    try{ return JSON.parse(localStorage.getItem(this._NS) || '{}'); }catch(e){ return {}; }
  },
  _save(data){ localStorage.setItem(this._NS, JSON.stringify(data)); },
  _key(){
    // XXXX-XXXX-XXXX-XXXX alphanumeric
    const part = () => Array.from({length:4}, _=>((Math.random()*36)|0).toString(36).toUpperCase()).join('');
    return `${part()}-${part()}-${part()}-${part()}`;
  },
  generate(productId){
    const data = this._load();
    const k = this._key();
    const list = data[productId] || [];
    list.push({key:k, redeemed:false, ts:Date.now()});
    data[productId] = list;
    this._save(data);
    return k;
  },
  redeem(key){
    const data = this._load();
    for(const pid of Object.keys(data)){
      const item = (data[pid]||[]).find(x => x.key === key);
      if(item && !item.redeemed){ item.redeemed = true; this._save(data); return true; }
      if(item && item.redeemed){ return false; }
    }
    return false;
  },
  fake(){ return this._key(); }
};
