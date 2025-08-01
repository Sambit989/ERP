fetch('https://gietuerp.in/StudentDashboard/ExamDetails', {
  method: 'GET',
  headers: {
    'Cookie': 'your_cookie_here', // Replace with your actual cookies
  },
})
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok ' + response.statusText);
    }
    return response.text(); // Parse the response as HTML text
  })
  .then(html => {
    console.log(html); // Log the HTML content to the console
    // You can manipulate or extract specific data from this HTML
  })
  .catch(error => console.error('Error:', error));
