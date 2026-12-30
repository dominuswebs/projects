import { ocdPanel as TemplateOcdPanel } from '../../templates/templates.js';

function ocdPanel(oCfg) {

	const params = new URLSearchParams(window.location.search);
	
	// Get query parameters
	const screenNumber = params.get('screennumber');
	const laneNumber = params.get('channelset');
	const store = params.get('store');
	const ocdTargetEnvironmentDomain = params.get("ocdenv");
	const ocdwhtl = params.get('ocdwhtl')
	const tagList = params.get('tags');

	// Conditional Iframe display and URL setting
	if (screenNumber && store && laneNumber && ocdTargetEnvironmentDomain) {
		console.log("[OCDPanel] Screen Number set to: ", screenNumber);

		if (screenNumber !== '3') {
			console.log("[OCDPanel] NOTE: This is NOT the usual Screen 3");
		}

		console.log("[OCDPanel] Store Code set to: ", store);
		console.log("[OCDPanel] Lane Number set to: ", laneNumber);

		// If no tags param, or it's empty brackets, we can continue.
		console.log("[OCDPanel] Tag list set to: ", tagList);
		if (!tagList || tagList.trim() === '[]' || tagList.trim() === '') {
			console.log("[OCDPanel] No tags query parameter found. No OCD to display.");
			return '';
		}

		// Parse the param value
		const tagString = tagList.trim().slice(1, -1);

		// If the string is empty after slicing (was just "[]"), continue.
		if (!tagString) {
			console.log("[OCDPanel] Empty tags array. No OCD to display.");
			return '';
		}

		// Split by comma and trim whitespace from each tag
		const tags = tagString.split(',').map(tag => tag.trim());

		// Find all tags that are for lane targeting
		const laneTags = tags.filter(tag => tag.startsWith('expocd_lane'));

		// Apply the logic
		// If no 'expocd-lane' tags are present, we don't need to filter.
		if (laneTags.length === 0) {
			console.log("[OCDPanel] No expocd_laneX_condition tags found. No OCD to display.");
			return '';
		}

		// If lane tags ARE present, check if one of them matches the current laneNumber
		const matchingTag = `expocd_lane${laneNumber}_condition`;
		if (laneTags.includes(matchingTag)) {
			console.log(`[OCDPanel] Matching lane tag found: ${matchingTag}.`);
		} else {
			console.log(`[OCDPanel] Lane tags found (${laneTags.join(', ')}), but none match current lane ${laneNumber}. No OCD to display.`);
			return '';
		}

		let iframeUrl = "";

		if (laneTags.includes(matchingTag) && ocdTargetEnvironmentDomain) {
			let decodedOcdUrlString = decodeURIComponent(ocdTargetEnvironmentDomain);
			if (!decodedOcdUrlString.startsWith('http://') && !decodedOcdUrlString.startsWith('https://')) {
				decodedOcdUrlString = 'https://' + decodedOcdUrlString;
			}
			const ocdUrl = new URL(decodedOcdUrlString);
			ocdUrl.searchParams.delete('store');
			let newStoreValue = store;
			if (laneNumber === '2') {
				newStoreValue += '-2';
			}
			ocdUrl.searchParams.append('store', newStoreValue);

			iframeUrl = ocdUrl.href;
			console.log("[OCDPanel] OCD environment set to: ", ocdTargetEnvironmentDomain);
			console.log("[OCDPanel] OCD iFrame URL set to: ", iframeUrl);

			if (iframeUrl) {
				// Create and configure the iframe
				const defaultStyles = 'position: absolute; bottom: 0; left: 0; width: 100%; height: 728px; border: none; box-sizing: border-box; background-color: transparent; z-index: 999; ';
				let styleList = defaultStyles;

				// Get the specific values from the 'ocdwhtl' CSV param
				let w, h, t, l;
	
				if (ocdwhtl) {
					// Split the CSV string into an array.
					// Destructuring will assign values from the array, or 'undefined' if not present.
					// e.g., "600,400".split(',') -> ['600', '400'] -> w='600', h='400', t=undefined, l=undefined
					[w, h, t, l] = ocdwhtl.split(',');
					console.log(`[OCDPanel] ocdwhtl set to: w=${w}, h=${h}, t=${t}, l=${l}`);
				} else {
					console.log("[OCDPanel] No OCD position and dimension values provided. Defaults used.");
				}

				// Set the iframe's style properties if the parameters exist
				// This logic handles 'undefined' values accordingly
				
				if (w) {
					// Use the helper to add 'px' if no unit is specified
					styleList += `width: ${formatUnit(w)} !important; `;
					console.log(`[OCDPanel] OCD panel width set to: ${formatUnit(w)}`);
				}

				if (h) {
					styleList += `height: ${formatUnit(h)} !important; `;
					console.log(`[OCDPanel] OCD panel height set to: ${formatUnit(h)}`);
				}

				// Check for position parameters
				if (t || l) {
					styleList += `position: absolute; `;

					if (t) {
						styleList += `top: ${formatUnit(t)} !important; `;
						console.log(`[OCDPanel] OCD panel top value set to: ${formatUnit(t)}`);
					}

					if (l) {
						styleList += `left: ${formatUnit(l)} !important; `;
						console.log(`[OCDPanel] OCD panel left value set to: ${formatUnit(l)}`);
					}
				}

				console.log(`[OCDPanel] OCD Panel styleList: `, styleList);

				const iframeConfig = {
					styles: styleList,
					src: iframeUrl
				}

				console.log("[OCDPanel] OCD Panel iFrame URL set to:", iframeConfig.src);
				const ocdPanelIframe = TemplateOcdPanel(iframeConfig);
				// console.log('[OCDPanel] Element', ocdPanelIframe);
				return ocdPanelIframe;
			} else {
				console.log("[OCDPanel] No valid iFrame URL. OCD overlay not displayed.");
			}
		} else {
			console.log("[OCDPanel] No matching Store Profile tag found for lane or invalid or no 'ocdenv' query param provided. OCD overlay not displayed.");
		}
	} else {
		console.log("[OCDPanel] Invalid values for screenNumber, ocdEnv, laneNumber or store. OCD overlay not displayed.");
	}
	return '';
}

/**
 * A helper function to add 'px' to a value if it's just a number.
 * This allows '500' to be treated as '500px' while '80%' remains '80%'.
 * @param {string} value - The dimension value (e.g., "500", "500px", "80%")
 * @returns {string} - The value with a unit.
 */
function formatUnit(value) {
	// Check if the value is a number (no units)
	// /^\d+$/ is a regex for digits only from start to end.
	if (/^\d+$/.test(value)) {
		return value + 'px';
	}
	// Otherwise, return the value as-is (e.g., "500px", "80%", "50vh")
	return value;
}

export { ocdPanel };
