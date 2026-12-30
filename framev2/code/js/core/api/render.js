import * as Modules from '../../system/modules/modules.js';

const deferred = [];

// these must run after the content has been rendered
const deferredmodulesMap = [
    'timeline',
    'rotator'
]

function processMods(mods, domString) {

    for (const mod of mods) {
        if( deferredmodulesMap.includes(mod.module)) {
            deferred.push(mod);
            continue;
        }

        let temp = Modules[mod.module](mod.data);

        if(Array.isArray(temp) && temp.length > 0) { 
            domString = processMods(temp, domString); 
        } else if(temp) {
            domString += temp;
        } else { // module returns false
            continue;
        }
    }
    return domString
}

function executeModule(mod) {
    
    if( deferredmodulesMap.includes(mod.module) && !deferred.includes(mod)) {
        deferred.push(mod);
        return;
    }
    
    try {
        let res = Modules[mod.module](mod.data);

        if(Array.isArray(res) && res.length > 0) {
            let mods = ``;
            mods += processMods(res, mods);
            return mods;
        } else if(res){
            return res;
        } else {
            return '';
        }
    } catch (error) {
        console.error(error);
        return false;
    }
}

function generateContent(content, html = ``) {
    
    let dom = `` + html;

    for (let mod of content) {
        
        let modElem = executeModule(mod);

        if(Array.isArray(modElem)) {
            dom = generateContent(modElem, dom);
        } else if( modElem ) {
            dom += modElem;
        } else {
            continue;
        }
    }

    return dom;
}

function render(elem, content) {
    const gContent = generateContent(content);
    elem.insertAdjacentHTML('beforeend', gContent);
}

function executeDeferredModules() {
    if(deferred.length > 0) {
        deferred.map((mod) => {
            executeModule(mod)});
    }
}

export { render, generateContent, executeModule, executeDeferredModules };