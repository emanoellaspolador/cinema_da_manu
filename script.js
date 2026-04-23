
document.addEventListener('DOMContentLoaded', function() {
    
  
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        
      
        contactForm.addEventListener('submit', function(event) {
            
            
            event.preventDefault();
            
     
            alert('Mensagem enviada com sucesso!');

            contactForm.reset();
            
        });
    }
    
});

