

// Timeout for inactivity

let inactivityTimer;

function resetInactivityTImer(){

  clearTimeout(inactivityTimer);

  inactivityTimer = setTimeout(()=>{

    window.location.href=`./Loginform.html`;

  },300000);

}

 ['mousemove','keydown','click','scroll','touchstart'].forEach(navi=>{
    document.addEventListener(navi,resetInactivityTImer);
  });

resetInactivityTImer();