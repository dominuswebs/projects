import * as Validate from '../../../core/api/validate.js';
import * as DividerTemplate from '../../templates/shapes/divider.js';

function dividerDotted(oCfg) {

    let vCfg = {
        top:Validate.validatePosition(oCfg.position.top),
        left:Validate.validatePosition(oCfg.position.left),
        classes: Validate.validateProperty(oCfg.classes) ? oCfg.classes : ""
    };

    return DividerTemplate.dividerDotted(vCfg);
}

export { dividerDotted };