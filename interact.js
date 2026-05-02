const contactLink = document.getElementById('contactLink'); 
const modalOverlay = document.getElementById('modalOverlay'); 
const submitBtn = document.getElementById('submit-btn'); 

contactLink.addEventListener('click', function() { 
    modalOverlay.classList.remove('d-none'); 
}); 
submitBtn.addEventListener('click', function() { 
    let nameInput = document.getElementById("nameInput").value; 
    let messageInput = document.getElementById("messageInput").value; 
    let responseArea = document.getElementById("responseArea"); 
    document.getElementById("greeting").textContent = "Hello, " + nameInput + "!"; 
    document.getElementById("message").textContent = messageInput; 
    responseArea.classList.remove("d-none"); 
}); 

window.addEventListener('click', function(event) { 
    if (event.target == modalOverlay) { 
        modalOverlay.classList.add('d-none'); 
    } 
}); 