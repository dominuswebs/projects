import * as Validate from '../../../core/api/validate.js';
import { processElement } from '../../../core/api/element.js';
import { iframe as TemplateIframe } from '../../templates/templates.js';

function iframe(oCfg) {
	if (!Validate.validateProperty('src') && src == '') {
		return false;
	}
	const parentParams = window.location.search;
	// log the oCfg object for debugging
	const iConfig = processElement(oCfg);
	iConfig.src = `../${oCfg.src}/index.html${parentParams}`;

	return TemplateIframe(iConfig);
}

export { iframe };
