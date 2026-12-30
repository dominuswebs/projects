import { getConstant } from '../../../core/api/constants.js';
import { processElement } from '../../../core/api/element.js';
import { validatePath, validateProperty } from '../../../core/api/validate.js';
import * as Video from '../../templates/media/video.js';

function moduleVideo(oData) {
    let vidOb = processElement(oData);
    
    // Get asset folder based on time setting

    const folder = validateProperty(oData.folder) && validatePath(oData.folder) || '';

    // Create full path with appropriate folder
    vidOb.path = getConstant('mediaPath') + folder + oData.name + getConstant('videoExtension');
    return Video.video(vidOb);
}

export { moduleVideo };