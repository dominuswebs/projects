import * as Render from '../../../core/api/render.js';
import { section } from '../../templates/templates.js';
import { processElement } from '../../../core/api/element.js';

function sectionContainer(oCfg) {

    if(oCfg.modules.length == 0) {
        return false;
    }

    const sConfig = processElement(oCfg);

    const sContent = Render.generateContent(oCfg.modules);
    
    return section(sConfig, sContent); 
}

export { sectionContainer };