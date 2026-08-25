document.getElementById('userForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const responseMsg = document.getElementById('responseMessage');

  responseMsg.style.color = 'black';
  responseMsg.innerText = 'Submitting...';

  try {
    // Backend API ko Request bhej rahe hain
    const response = await fetch('http://localhost:3000/api/add-user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email })
    });

    const result = await response.json();

    if (result.success) {
      responseMsg.style.color = 'green';
      responseMsg.innerText = result.message;
      document.getElementById('userForm').reset(); // Form clear kar dein
    } else {
      responseMsg.style.color = 'red';
      responseMsg.innerText = result.message;
    }
  } catch (error) {
    console.error('Error:', error);
    responseMsg.style.color = 'red';
    responseMsg.innerText = 'Server se connect nahi ho paya!';
  }
});