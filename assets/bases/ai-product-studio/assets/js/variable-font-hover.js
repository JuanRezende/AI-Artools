(function () {
  function splitChars(el){
    var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null);
    var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(node){
      if(!node.textContent.trim()) return;
      var frag=document.createDocumentFragment();
      node.textContent.split('').forEach(function(ch){
        if(ch===' '){frag.appendChild(document.createTextNode(' '));return;}
        var s=document.createElement('span'); s.className='wchar'; s.textContent=ch; frag.appendChild(s);
      });
      node.parentNode.replaceChild(frag,node);
    });
  }
  document.querySelectorAll('h1, h2').forEach(splitChars);
  var chars=Array.prototype.slice.call(document.querySelectorAll('.wchar'));
  var mx=-9999,my=-9999;
  window.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;},{passive:true});
  (function tick(){
    for(var i=0;i<chars.length;i++){
      var s=chars[i], r=s.getBoundingClientRect();
      if(r.bottom<-80||r.top>innerHeight+80) continue;
      var d=Math.hypot(mx-(r.left+r.width/2),my-(r.top+r.height/2));
      var w=d<200?600+(1-d/200)*300:600;
      s.style.fontVariationSettings="'wght' "+Math.round(w);
    }
    requestAnimationFrame(tick);
})();
})();
