
function getConfig() {
    const cfg = window['config'];

	return typeof(cfg) === 'object' ? cfg : {};
}

function getSettings() {
    const settings = getConfig()["settings"];
	return typeof(settings) === 'object' ? settings : {};
}

function getContent() {
    const content = getConfig()["content"];
	return typeof(content) === 'object' ? content : {};
}

export { getSettings, getContent };