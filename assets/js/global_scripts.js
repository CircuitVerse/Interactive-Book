/*
 * Global Scripts for Interactive Book
 */

// Switch Color Scheme as soon as possible
var searchText = "mode";
var storageItem = "colorMode";
var isDarkMode = localStorage.getItem(storageItem);

if (isDarkMode == 0 || isDarkMode == null) {
	isDarkMode = 0;
	localStorage.setItem(storageItem, isDarkMode);
} else if (isDarkMode == 1) {
	jtd.setTheme('circuitversedark');

}

$(document).ready(function () {

	// Link the sidebar CircuitVerse heading back to the main CircuitVerse site
	$('a.site-title').attr('href', 'https://circuitverse.org/');

	//dark mode functionality
	var a = $('a.site-button:contains("mode")');

	if (isDarkMode == 1) {

		a.html('<i class="fas fa-sun"></i> Light mode');
	}

	a.click(function () {

		if (isDarkMode == 0 || isDarkMode == null) {
			jtd.setTheme('circuitversedark');
			a.html('<i class="fas fa-sun"></i> Light mode');
			isDarkMode = 1;
			localStorage.setItem(storageItem, isDarkMode);
		} else {
			jtd.setTheme('circuitverse');
			a.html('<i class="fas fa-moon"></i> Dark mode');
			isDarkMode = 0;
			localStorage.setItem(storageItem, isDarkMode);
		}

		// Reset Disqus thread to reload with matching color scheme
		setTimeout(function () { DISQUS.reset({ reload: true }); }, 500);
		return false;
	});

	// Collapse active nav lists if opened
	$(".nav-list-expander").click(function () {
		$(this).parent().siblings().removeClass("active");
	});

});
