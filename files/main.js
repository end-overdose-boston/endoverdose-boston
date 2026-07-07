// Mobile menu toggle
document.addEventListener('click',function(e){
  var btn=e.target.closest('.menu-btn');
  if(btn){document.getElementById('navlinks').classList.toggle('open');return;}
  if(!e.target.closest('.nav')){var n=document.getElementById('navlinks');if(n)n.classList.remove('open');}
});

// Click-to-highlight: clicking a section nav link turns it red and keeps it
// red until another is clicked. Only runs where the section anchors exist.
(function(){
  var ids=['volunteer','donate','training'];
  if(ids.map(function(id){return document.getElementById(id);}).filter(Boolean).length===0) return;
  var navLinks=document.querySelectorAll('.nav-links a[href*="#"]');
  navLinks.forEach(function(a){
    a.addEventListener('click',function(){
      var m=a.getAttribute('href').match(/#(volunteer|donate|training)/);
      if(!m) return;
      ids.forEach(function(id){
        var link=document.querySelector('.nav-links a[href$="#'+id+'"]');
        if(link) link.classList.toggle('active', id===m[1]);
      });
    });
  });
})();
