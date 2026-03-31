document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault(); // no envía nada real
  const status = document.getElementById('status');
  
  status.textContent = "Conectando al servidor..."; // nuevo mensaje
  status.style.opacity = '1'; // aparece
  
  setTimeout(() => {
    status.textContent = "¡Conectado!"; // opcional, para que parezca que "funcionó"
    setTimeout(() => { status.style.opacity = '0'; }, 2000); // desaparece después
  }, 3000); // 3 segundos de "conectando"
});