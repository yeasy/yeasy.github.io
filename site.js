// The e-mail address is assembled here at runtime so it never appears in the page source,
// where address-harvesting bots look for it. Links marked data-email become mailto links;
// data-email="show" also displays the address as the link text.
(function () {
    var parts = ['yangbaohua', 'gmail', 'com'];
    var address = parts[0] + '@' + parts[1] + '.' + parts[2];
    var links = document.querySelectorAll('a[data-email]');
    for (var i = 0; i < links.length; i++) {
        links[i].setAttribute('href', 'mailto:' + address);
        if (links[i].getAttribute('data-email') === 'show') {
            links[i].textContent = address;
        }
    }
})();
