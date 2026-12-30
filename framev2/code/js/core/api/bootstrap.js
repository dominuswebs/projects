import { loadData } from './load.js';
import { getConstant } from './constants.js';
import { getSettings, getContent } from './contentConfig.js';
import { render, executeDeferredModules } from './render.js';
import { contentType } from './util.js';

export const storeData = {
    priceData: '',
    energyData: '',
    priceTier: '',
    store: '',
    daypart: '',
    tags: [],
};

export const schedule = [];

async function init() {
    
    const data = await loadData();
    
    const root = document.getElementById('container');
    
    let screenClasses = [];

    // add extra classes 
    if (getSettings()['classes'] != undefined) {
        screenClasses = getSettings()['classes'].split(' ');
    }


    root.classList.add(getSettings()['orientation'], getSettings()['daypart'], ...screenClasses);

    if (contentType() !== null) {
        root.classList.add(contentType());
    }

    if (JSON.stringify(storeData.priceData) != JSON.stringify(data.pData) || JSON.stringify(storeData.energyData) != JSON.stringify(data.eData)) {
        storeData.priceData = data.pData;
        storeData.energyData = data.eData;
        storeData.priceTier = data.pTier;
        storeData.store = data.store;

        // get file daypart
        storeData.daypart = getSettings()['daypart'];

        // Store tags exactly as received for compatibility with the rest of the system
        storeData.tags = data.tags;

        // TODO - image load failure
        // errorHandling();
        root.innerHTML = '';
        render(root, getContent());
    }

    // execute deferred modules
    setTimeout(function(){
        executeDeferredModules();
    }, 3000);
    
    if (getConstant('checkForDDMBUpdates')) {
        setTimeout(() => init(), getConstant('updateInterval') * 1000);
    }
}

export { init };
