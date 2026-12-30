import * as Badge from './module-badge.js';
import * as Image from './module-image.js';
import * as Video from './module-video.js';
import * as Vector from './module-vector.js';

const moduleMap = {
    moduleImage: Image.moduleImage,
    moduleBadge: Badge.moduleBadge,
    moduleVideo: Video.moduleVideo,
    moduleVector: Vector.moduleVector,
};

function renderMedia(aMedia) {
    
    let mediaElems = ``;

    aMedia.forEach((media) => {
        const mediaModule = moduleMap[media['module']];

        if (mediaModule && typeof mediaModule === 'function') {
            mediaElems += mediaModule(media.data); 
        }
    });

    return mediaElems;
}

export { renderMedia }