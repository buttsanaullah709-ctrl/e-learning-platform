document.getElementById('loginForm').addEventListener('submit', function(e) {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Validate email format
  if (!email.includes('@')) {
    alert('Please enter a valid email address');
    e.preventDefault(); // Prevent form submission
    return false;
  }
  
  // Validate password length
  if (password.length < 6) {
    alert('Password must be at least 6 characters');
    e.preventDefault();
    return false;
  }
});