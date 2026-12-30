import { getAnimation } from '../../../core/api/animations.js';
import { initTimeSync } from '../../../core/api/sync.js';

function normaliseTimeline(steps) {
    return steps.sort((a, b) => a.when - b.when);
}

function executeTimeline() {

}

function executeTimelineAction(elements) {

    for ( const elem in elements) {

        const e = document.querySelector(`[data-anim-id=${elem}]`);

        for (const actions of elements[elem]) {
            
            if(typeof actions == "string") {
                let animation = getAnimation(actions);
                animation(e);
            } else {
                let animation = getAnimation(actions.animation)
                animation(e, actions.duration)
            }
        }
    }

}

function timeline(oCfg) {
    
    // validate configuration 

    const duration = oCfg.duration ?? 60;
    
    const isSync = oCfg.sync ?? false;

    const timelineSteps = normaliseTimeline(oCfg.steps);

    const time = isSync ? initTimeSync() : null;

    if(time) {
        console.log(time.now());
    }
    
    executeTimelineAction(timelineSteps[0].elements)

}


export { timeline };
