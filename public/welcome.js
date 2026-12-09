(()=>{
 const $=id=>document.getElementById(id);const landing=$('welcomePage'),app=document.querySelector('.app');
 function enterMap(){landing.classList.add('hidden');app.classList.remove('hidden');document.body.classList.add('map-mode');setTimeout(()=>{if(window.shadeMap&&typeof window.shadeMap.invalidateSize==='function')window.shadeMap.invalidateSize(true);else window.dispatchEvent(new Event('resize'));},180);}
 function showAuth(mode){if(typeof window.openShadeAuth==='function'){window.openShadeAuth(mode);return;}$('authModal').classList.remove('hidden');$('loginTab').click();if(mode==='signup')$('signupTab').click();}
 $('exploreMap').onclick=enterMap;$('footerExplore').onclick=enterMap;
 $('welcomeSignIn').onclick=()=>showAuth('login');$('heroSignIn').onclick=()=>showAuth('login');$('welcomeCreate').onclick=()=>showAuth('signup');
 $('welcomeAboutLink').onclick=()=>$('welcomeAbout').scrollIntoView({behavior:'smooth',block:'center'});
 $('welcomePartner').onclick=()=>showAuth('signup');
 document.addEventListener('shade:user-ready',()=>enterMap());
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('authModal').classList.contains('hidden'))$('authModal').classList.add('hidden')});
})();
