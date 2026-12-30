import { getAnimation } from '../../../core/api/animations.js';


function rotator(data) {
    const sync = data.sync;
    const items = data.items;
    const rotatorConfig = [];


    if(items.length == 0) {
        return false;
    }

    items.map(item => {
        // process module
        if(item.id != '' && item.duration > 0) {
            let domElem = document.querySelector(`[data-anim-id="${item.id}"]`);

            if(domElem) {
                rotatorConfig.push([
                    item.duration, 
                    domElem
                ]);
            }
        }
    });

    // no need to do anything
    if(rotatorConfig.length <= 1) {
        return;
    }

    // hide all elements except the first
    rotatorConfig.map((item, index) => {
        if(index != 0) {
            getAnimation('hide')(item[1]);
        }
    });

    executeRotator(rotatorConfig, 0);
}

function executeRotator(config, index) {

    let nextIndex;

    setTimeout(() => {

        if(index >= config.length - 1) {
            nextIndex = 0;
        } else {
            nextIndex = index + 1;
        }

        const ifr = config[nextIndex][1];

        // reset the child timeline if it is an iframe
        if( ifr.tagName == 'IFRAME' ) {
            ifr.contentWindow.resetTimeline()
        };

        getAnimation('fadeOut')(config[index][1]);
        getAnimation('fadeIn')(config[nextIndex][1]);
        
        executeRotator(config, nextIndex);

    }, config[index][0] * 1000)
}

export { rotator };