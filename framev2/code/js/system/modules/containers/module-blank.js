import { blank } from '../../templates/templates.js';
import { processElement } from "../../../core/api/element.js";

function blankContainer(oCfg) {

    const bConfig = processElement(oCfg);

    return blank(bConfig); 
}

export { blankContainer };