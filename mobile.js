/* ===== منيو الموبايل + تحويل الجداول لجدول بيتسحب ===== */

(function () {

    function ready(fn) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", fn);
        } else {
            fn();
        }
    }

    ready(function () {

        /* --- زرار المنيو --- */
        var sidebar = document.querySelector(".sidebar");

        if (sidebar) {
            var bar = document.querySelector(".topbar, .top-header");

            if (bar && !document.getElementById("navToggle")) {
                var btn = document.createElement("button");
                btn.type = "button";
                btn.id = "navToggle";
                btn.className = "nav-toggle";
                btn.setAttribute("aria-label", "Menu");
                btn.setAttribute("aria-expanded", "false");
                btn.innerHTML = "<span></span><span></span><span></span>";
                bar.insertBefore(btn, bar.firstChild);
            }

            if (!document.querySelector(".nav-overlay")) {
                var overlay = document.createElement("div");
                overlay.className = "nav-overlay";
                document.body.appendChild(overlay);
            }

            function closeNav() {
                document.body.classList.remove("nav-open");
                var b = document.getElementById("navToggle");
                if (b) { b.setAttribute("aria-expanded", "false"); }
            }

            document.addEventListener("click", function (event) {
                var target = event.target;

                if (target.closest && target.closest("#navToggle")) {
                    var open = document.body.classList.toggle("nav-open");
                    target.closest("#navToggle").setAttribute("aria-expanded", open ? "true" : "false");
                    return;
                }

                if (target.closest && (target.closest(".nav-overlay") || target.closest(".sidebar a"))) {
                    closeNav();
                }
            });

            document.addEventListener("keydown", function (event) {
                if (event.key === "Escape") { closeNav(); }
            });

            window.addEventListener("resize", function () {
                if (window.innerWidth > 900) { closeNav(); }
            });
        }

        /* --- الجداول: نلفها في div بيتسحب --- */
        Array.prototype.forEach.call(document.querySelectorAll("table"), function (table) {
            var parent = table.parentElement;
            if (parent && parent.classList.contains("table-scroll")) { return; }
            var wrap = document.createElement("div");
            wrap.className = "table-scroll";
            parent.insertBefore(wrap, table);
            wrap.appendChild(table);
        });
    });
})();
