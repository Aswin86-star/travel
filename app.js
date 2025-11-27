/* Smooth scroll */
function scrollTo(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

/* Booking Modal */
function openBooking(place){
  modal.style.display="grid";
  modalTitle.innerText = place + " Luxury Trip";
  success.innerText="";
}
function closeBooking(){modal.style.display="none";}
function confirmBooking(){
  if(!nameInput.value || !emailInput.value){
    alert("Fill all fields bro");
    return;
  }
  success.innerText="✅ Booking Successful! We will contact you.";
}

/* Search */
function filterCards(){
  const val = searchInput.value.toLowerCase();
  document.querySelectorAll(".glass").forEach(card=>{
    card.style.display = card.dataset.name.includes(val) ? "block":"none";
  });
}

/* Favorites */
function toggleFav(el){el.classList.toggle("active");}

/* Spotlight hover */
document.querySelectorAll(".glass").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    card.style.setProperty("--x",e.offsetX+"px");
    card.style.setProperty("--y",e.offsetY+"px");
  });
});

/* Sign In Modal */
function openLogin(){loginModal.style.display="grid";}
function closeLogin(){loginModal.style.display="none";}
function login(){
  if(!loginEmail.value || !loginPass.value){
    alert("Enter email & password");
    return;
  }
  alert("✅ Signed in successfully!");
  closeLogin();
}
