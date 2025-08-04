// ==UserScript==
// @name         ODOO - TRADER D'IMAGES
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Amélioration de ODOO pour les équipes de Trader d'Images
// @author       Teddy BURGUN
// @match        *://traderdimages.odoo-oci.fr/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=odoo.com
// @grant        GM_addStyle
// @license      TRADERDIMAGES
// @updateURL    https://github.com/Traderdimages/TAMPERMONKEY/raw/refs/heads/main/ODOO%20-%20TRADER%20D'IMAGES-1.0.user.js
// @downloadURL  https://github.com/Traderdimages/TAMPERMONKEY/raw/refs/heads/main/ODOO%20-%20TRADER%20D'IMAGES-1.0.user.js
// ==/UserScript==

(function() {
    'use strict';

    // --- Add styles for the new "Compact Mode" and the new button location ---
    GM_addStyle(`
        /* Hide text columns and expand the product column when compact mode is active */
        body.compact-reorder-mode .o_list_renderer .o_list_table tbody > tr > td:not(.o_list_record_selector):not(.o_handle_cell):not(.o_list_button):not(.o_list_record_remove).o_list_text {
            display: none !important;
        }
        body.compact-reorder-mode th[data-name="product_template_id"] {
            max-width: 2000px !important;
            width: 2000px !important;
        }
        body.compact-reorder-mode td[name="product_template_id"] {
            max-width: none !important;
            white-space: normal !important;
        }

        /* Style for the new button to make it look like a tab */
        #compact-view-btn {
            /* Inherit tab styles */
            background: none;
            border: solid;
            font-weight: 500;
            padding: 0.5rem 1rem;
            border-width: 1px;
            border-color: #c9ccd2;
            }

        #compact-view-btn.compact-mode-active {
        background-color: #A5D0E4;
        }

        /* Style for the active toggle button, mimicking an active tab */
        #compact-view-btn.compact-mode-active {
            color: var(--o-nav-tabs-link-active-color, #017e84);
            border-bottom: 2px solid var(--o-nav-tabs-link-active-border-color, #017e84);
        }
    `);

    // --- Main Logic ---

    function addToggleButton() {
        // Find the "Other Information" tab link
        const targetLink = document.querySelector('a[name="other_information"]');
        if (!targetLink) return;

        // Find its parent list item (the tab itself)
        const targetTab = targetLink.closest('li.nav-item');

        // Exit if the tab isn't found or if our button is already on the page
        if (!targetTab || document.querySelector('#compact-view-btn-li')) {
            return;
        }

        // Create a new list item to hold our button
        const newButtonLi = document.createElement('li');
        newButtonLi.className = 'nav-item';
        newButtonLi.id = 'compact-view-btn-li';

        // Create the toggle button
        const toggleButton = document.createElement('button');
        toggleButton.id = 'compact-view-btn';
        toggleButton.className = 'nav-link'; // Use Odoo's class for styling
        toggleButton.innerHTML = '<i class="fa fa-compress me-1"/>&nbsp;Vue compacte';
        toggleButton.type = 'button';
        toggleButton.title = 'Cliquez pour réordonner les lignes';

        toggleButton.addEventListener('click', toggleCompactMode);

        newButtonLi.appendChild(toggleButton);

        // Insert our new tab/button after the "Other Information" tab
        targetTab.after(newButtonLi);
    }

    function toggleCompactMode(event) {
        const button = event.currentTarget;

        // Add or remove the class from the body
        document.body.classList.toggle('compact-reorder-mode');

        // Update the button's appearance to show the current state
        if (document.body.classList.contains('compact-reorder-mode')) {
            button.classList.add('compact-mode-active');
            button.innerHTML = '<i class="fa fa-expand me-1"/>&nbsp;Vue étendue';
        } else {
            button.classList.remove('compact-mode-active');
            button.innerHTML = '<i class="fa fa-compress me-1"/>&nbsp; Vue compacte';
        }
    }

    // --- Observer to add the button when the view changes ---
    const observer = new MutationObserver(() => {
        setTimeout(addToggleButton, 750);
    });
    observer.observe(document.body, { childList: true, subtree: true });

})();
