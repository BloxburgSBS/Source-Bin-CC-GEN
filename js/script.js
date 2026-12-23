$(function () {

    //little consol msg
    console.log('%c FSSQUAD.com BIN]cc ', "background: #5A8DEE; color: #F2F4F4; font-size: 30px;");
    console.log('%c Developing_With_Love❤ | 2020 © FSSQUAD.com ', "background: #F2F4F4; color: #5A8DEE; font-size: 10px;");

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.backtotop').fadeIn('slow');
        } else {
            $('.backtotop').fadeOut('slow');
        }
    });
    $('.backtotop').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1000);
        return false;
    });

    // Initiate popover
    $('[data-toggle="tooltip"]').tooltip();

    // Copy all generated output (mobile-friendly)
    function showCopyState(btn, originalHtml, success) {
        if (!btn) return;
        btn.innerHTML = success
            ? '<i class="fa fa-check"></i> Copied!'
            : '<i class="fa fa-times"></i> Copy Failed';
        btn.classList.remove('btn-primary');
        btn.classList.add(success ? 'btn-success' : 'btn-danger');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () {
            btn.innerHTML = originalHtml;
            btn.classList.remove('btn-success', 'btn-danger');
            btn.classList.add('btn-primary');
        }, 1800);
    }

    $('#copyAll').on('click', function () {
        var btn = this;
        var originalHtml = btn.innerHTML;
        var ta = document.getElementById('output2');
        var text = ta ? ta.value : '';

        function fallbackCopy() {
            if (!ta) {
                showCopyState(btn, originalHtml, false);
                return;
            }
            ta.focus();
            ta.select();
            ta.setSelectionRange(0, text.length);
            var ok = false;
            try {
                ok = document.execCommand('copy');
            } catch (e) {
                ok = false;
            }
            showCopyState(btn, originalHtml, ok);
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(function () {
                showCopyState(btn, originalHtml, true);
            }).catch(function () {
                fallbackCopy();
            });
        } else {
            fallbackCopy();
        }
    });
    
});