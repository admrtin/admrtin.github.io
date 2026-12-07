// Light/dark toggle. Without a saved choice the site follows the OS setting.
const root = document.documentElement;
const button = document.querySelector(".theme-toggle");
const media = window.matchMedia("(prefers-color-scheme: dark)");

function current() {
	return root.dataset.theme || (media.matches ? "dark" : "light");
}

function sync() {
	const dark = current() === "dark";
	// Label names the mode you switch *to*
	button.textContent = dark ? "Light" : "Dark";
	button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

if (button) {
	button.hidden = false;
	sync();
	media.addEventListener("change", sync);
	button.addEventListener("click", () => {
		const next = current() === "dark" ? "light" : "dark";
		root.dataset.theme = next;
		try { localStorage.setItem("theme", next); } catch (e) {}
		sync();
	});
}
