(function block()
{
'use strict';

// Make harvesting the e-mail address harder.
window.setTimeout(
    function callback()
    {
    var
        anchor = document.getElementById('email'),
        address = String.fromCharCode(
        97, 103, 111, 115, 116, 98, 105, 114, 111, 64,
        112, 114, 111, 116, 111, 110, 46, 109, 101
        );

    anchor.href = "mailto:" + address;
    },
    10
);

})();
