const statusText = document.getElementById('status-text');

statusText.addEventListener('click', function() {
    const currentStatus = this.innerText;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentStatus;
    input.classList.add('status-input');

    this.replaceWith(input);
    input.focus();

    const saveStatus = () => {
        statusText.innerText = input.value || "Встановити статус...";
        input.replaceWith(statusText);
    };

    input.addEventListener('blur', saveStatus);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') saveStatus();
    });
});