// --- URL map shim (prepended; also covers pthread workers which load this script) ---
(function(){
  if (typeof globalThis.fetch !== 'function') return;
  const origFetch = globalThis.fetch.bind(globalThis);
  const URL_MAP = {
    'data/fonts.dat':'data/11-fonts.dat',
    'data/gui-icons.dat':'data/12-gui-icons.dat',
    'data/translations.dat':'data/13-translations.dat',
    'data/shaders.dat':'data/14-shaders.dat',
    'data/vkeybd_default.zip':'data/15-vkeybd_default.zip',
    'data/scummmodern.zip':'data/16-scummmodern.zip',
    'data/index.json':'data/17-index.json',
    'data/achievements.dat':'data/16-achievements.dat',
    'data/drascula.dat':'data/17-drascula.dat',
    'data/queen.tbl':'data/18-queen.tbl',
    'data/sky.cpt':'data/19-sky.cpt',
    'data/gui-icons/index.json':'data/gui-icons/20-index.json',
    'data/gui-icons/icons/index.json':'data/gui-icons/icons/21-index.json',
    'data/plugins/index.json':'data/plugins/18-index.json',
    'data/plugins/libdrascula.so':'data/plugins/19-libdrascula.so',
    'data/plugins/libqueen.so':'data/plugins/20-libqueen.so',
    'data/plugins/libsky.so':'data/plugins/21-libsky.so',
    'data/games/index.json':'data/games/22-index.json',
    'data/games/BASS-Floppy-1.3/index.json':'data/games/BASS-Floppy-1.3/7-index.json',
    'data/games/BASS-Floppy-1.3/sky.dsk':'data/games/BASS-Floppy-1.3/4-sky.dsk',
    'data/games/BASS-Floppy-1.3/sky.dnr':'data/games/BASS-Floppy-1.3/14-sky.dnr',
    'data/games/FOTAQ_Floppy/index.json':'data/games/FOTAQ_Floppy/12-index.json',
    'data/games/FOTAQ_Floppy/queen.1':'data/games/FOTAQ_Floppy/11-queen.1',
    'data/games/drascula-1.0/index.json':'data/games/drascula-1.0/12-index.json',
    'data/games/drascula-1.0/drascula.doc':'data/games/drascula-1.0/13-drascula.doc',
    'data/games/drascula-1.0/Packet.001.part_aa':'data/games/drascula-1.0/13-Packet.001.part_aa',
    'data/games/drascula-1.0/Packet.001.part_ab':'data/games/drascula-1.0/14-Packet.001.part_ab',
    'data/games/drascula-1.0/track1.ogg':'data/games/drascula-1.0/15-track1.ogg',
    'data/games/drascula-1.0/track2.ogg':'data/games/drascula-1.0/26-track2.ogg',
    'data/games/drascula-1.0/track3.ogg':'data/games/drascula-1.0/3-track3.ogg',
    'data/games/drascula-1.0/track4.ogg':'data/games/drascula-1.0/6-track4.ogg',
    'data/games/drascula-1.0/track5.ogg':'data/games/drascula-1.0/7-track5.ogg',
    'data/games/drascula-1.0/track6.ogg':'data/games/drascula-1.0/8-track6.ogg',
    'data/games/drascula-1.0/track7.ogg':'data/games/drascula-1.0/9-track7.ogg',
    'data/games/drascula-1.0/track8.ogg':'data/games/drascula-1.0/10-track8.ogg',
    'data/games/drascula-1.0/track9.ogg':'data/games/drascula-1.0/11-track9.ogg',
    'data/games/drascula-1.0/track10.ogg':'data/games/drascula-1.0/16-track10.ogg',
    'data/games/drascula-1.0/track11.ogg':'data/games/drascula-1.0/17-track11.ogg',
    'data/games/drascula-1.0/track12.ogg':'data/games/drascula-1.0/18-track12.ogg',
    'data/games/drascula-1.0/track13.ogg':'data/games/drascula-1.0/19-track13.ogg',
    'data/games/drascula-1.0/track14.ogg':'data/games/drascula-1.0/20-track14.ogg',
    'data/games/drascula-1.0/track15.ogg':'data/games/drascula-1.0/21-track15.ogg',
    'data/games/drascula-1.0/track16.ogg':'data/games/drascula-1.0/22-track16.ogg',
    'data/games/drascula-1.0/track17.ogg':'data/games/drascula-1.0/23-track17.ogg',
    'data/games/drascula-1.0/track18.ogg':'data/games/drascula-1.0/24-track18.ogg',
    'data/games/drascula-1.0/track19.ogg':'data/games/drascula-1.0/25-track19.ogg',
    'data/games/drascula-1.0/track20.ogg':'data/games/drascula-1.0/27-track20.ogg',
    'data/games/drascula-1.0/track21.ogg':'data/games/drascula-1.0/28-track21.ogg',
    'data/games/drascula-1.0/track22.ogg':'data/games/drascula-1.0/29-track22.ogg',
    'data/games/drascula-1.0/track23.ogg':'data/games/drascula-1.0/30-track23.ogg',
    'data/games/drascula-1.0/track24.ogg':'data/games/drascula-1.0/31-track24.ogg',
    'data/games/drascula-1.0/track25.ogg':'data/games/drascula-1.0/32-track25.ogg',
    'data/games/drascula-1.0/track26.ogg':'data/games/drascula-1.0/33-track26.ogg',
    'data/games/drascula-1.0/track27.ogg':'data/games/drascula-1.0/34-track27.ogg',
    'data/games/drascula-1.0/track28.ogg':'data/games/drascula-1.0/1-track28.ogg',
    'data/games/drascula-1.0/track29.ogg':'data/games/drascula-1.0/2-track29.ogg',
    'data/games/drascula-1.0/track30.ogg':'data/games/drascula-1.0/4-track30.ogg',
    'data/games/drascula-1.0/track31.ogg':'data/games/drascula-1.0/5-track31.ogg'
  };
  function mapUrl(u){
    if(typeof u !== 'string') return u;
    let key = u;
    try { const p = new URL(u, location.href); key = (p.host === 'data') ? ('data' + p.pathname) : p.pathname; } catch(e){}
    key = key.replace(/^\/+/, '');
    if(Object.prototype.hasOwnProperty.call(URL_MAP, key)) return '/' + URL_MAP[key];
    return u;
  }
  globalThis.fetch = function(input, init){
    try{
      if(typeof input === 'string') return origFetch(mapUrl(input), init);
      if(input && input.url) return origFetch(new Request(mapUrl(input.url), input), init);
    }catch(e){}
    return origFetch(input, init);
  };
  try{
    const X = globalThis.XMLHttpRequest;
    if(X){
      const oOpen = X.prototype.open;
      X.prototype.open = function(m,u){
        try{ if(typeof u==='string') return oOpen.apply(this, [m, mapUrl(u)].concat([].slice.call(arguments,2))); }catch(e){}
        return oOpen.apply(this, arguments);
      };
    }
  }catch(e){}
})();
// --- end URL map shim ---
