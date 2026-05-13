document.getElementById("taskForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    
    const responseMsg = document.getElementById("responseMsg");
    const submitBtn = this.querySelector('button');
    
    // Disable button during submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        dueDate: document.getElementById("dueDate").value
    };

    try {
        const res = await fetch("/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        
        responseMsg.textContent = result.message;
        
        if (res.ok) {
            responseMsg.className = 'success';
            this.reset(); // Clear form on success
        } else {
            responseMsg.className = 'error';
        }
    } catch (error) {
        responseMsg.textContent = "Error connecting to server.";
        responseMsg.className = 'error';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Task';
    }
});
