function answer(response) {
    const responseText = document.getElementById('response');
    
    if (response === 'yes') {
        responseText.textContent = "Yay! 💕 I'm so happy you said yes! 😘";
        responseText.style.color = "green";
    } else {
        responseText.textContent = "Oh no! 😢 Maybe next year? 😅";
        responseText.style.color = "red";
    }

    // Disable buttons after selection
    document.querySelector('.yes-button').disabled = true;
    document.querySelector('.no-button').disabled = true;
}
