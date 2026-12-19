// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><a href="ch00-preface.html">Preface</a></li><li class="chapter-item expanded "><a href="ch01-the-one-thing-you-cant-fix-later.html">Chapter 1. The one thing you can&#39;t fix later</a></li><li class="chapter-item expanded "><a href="ch02-when-randomness-fails.html">Chapter 2. When randomness fails: Coldcard 2026 and the earlier cases</a></li><li class="chapter-item expanded "><a href="ch03-what-entropy-is.html">Chapter 3. What entropy is: bits, and how big 128 of them are</a></li><li class="chapter-item expanded "><a href="ch04-where-randomness-comes-from.html">Chapter 4. Where randomness comes from: devices, software, people, and how each fails</a></li><li class="chapter-item expanded "><a href="ch05-making-your-own.html">Chapter 5. Making your own: rolling dice for a seed</a></li><li class="chapter-item expanded "><a href="ch06-two-systems-one-foundation.html">Chapter 6. Keys and addresses</a></li><li class="chapter-item expanded "><a href="ch07-seed-phrases-and-bip39.html">Chapter 7. Seed phrases and BIP39: words and checksum</a></li><li class="chapter-item expanded "><a href="ch08-one-seed-many-keys.html">Chapter 8. One seed, many keys: BIP32, derivation paths, fingerprints, extended keys</a></li><li class="chapter-item expanded "><a href="ch09-one-set-of-words-many-wallets.html">Chapter 9. One set of words, many wallets: passphrases</a></li><li class="chapter-item expanded "><a href="ch10-utxos-vs-accounts.html">Chapter 10. Bitcoin unspent transaction outputs vs. Ethereum accounts</a></li><li class="chapter-item expanded "><a href="ch11-a-quiet-place.html">Chapter 11. A quiet place: the offline computer</a></li><li class="chapter-item expanded "><a href="ch12-getting-set-up.html">Chapter 12. Getting set up with the tools</a></li><li class="chapter-item expanded "><a href="ch13-from-dice-to-seed.html">Chapter 13. From dice to seed</a></li><li class="chapter-item expanded "><a href="ch14-verifying-a-wallet.html">Chapter 14. Verifying a wallet</a></li><li class="chapter-item expanded "><a href="ch15-sparrow-and-a-hardware-signer.html">Chapter 15. Sparrow and a hardware signer</a></li><li class="chapter-item expanded "><a href="ch16-ethereum-keys-and-addresses.html">Chapter 16. Ethereum keys and addresses</a></li><li class="chapter-item expanded "><a href="ch17-checking-an-address.html">Chapter 17. Checking an Ethereum address</a></li><li class="chapter-item expanded "><a href="ch18-ethereum-on-a-hardware-wallet.html">Chapter 18. Ethereum on a hardware wallet</a></li><li class="chapter-item expanded "><a href="ch19-multisig.html">Chapter 19. Multisignature wallets</a></li><li class="chapter-item expanded "><a href="ch20-backups.html">Chapter 20. Backups</a></li><li class="chapter-item expanded "><a href="ch21-testing-a-new-wallet.html">Chapter 21. Testing a new wallet before you fund it</a></li><li class="chapter-item expanded "><a href="ch22-a-security-checklist.html">Chapter 22. A security checklist for your setup</a></li><li class="chapter-item expanded "><a href="ch23-testing-the-tools.html">Chapter 23. Testing the tools</a></li><li class="chapter-item expanded affix "><li class="part-title">Appendices</li><li class="chapter-item expanded "><a href="appendix-a-why-the-tools-are-so-small.html">Appendix A. Why the tools are so small</a></li><li class="chapter-item expanded "><a href="appendix-b-reading-the-code.html">Appendix B. Reading the code</a></li><li class="chapter-item expanded affix "><a href="downloads.html">Downloads</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
