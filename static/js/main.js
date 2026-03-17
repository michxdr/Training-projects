// Auto-dismiss flash messages after 4 seconds
document.querySelectorAll('.messages li').forEach(function (msg) {
    setTimeout(function () {
        msg.style.transition = 'opacity 0.4s';
        msg.style.opacity = '0';
        setTimeout(function () { msg.remove(); }, 400);
    }, 4000);
});

// Close button for flash messages
document.querySelectorAll('.msg-close').forEach(function (btn) {
    btn.addEventListener('click', function () {
        var msg = btn.closest('li');
        msg.style.transition = 'opacity 0.2s';
        msg.style.opacity = '0';
        setTimeout(function () { msg.remove(); }, 200);
    });
});
