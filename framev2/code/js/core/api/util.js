import { getConstant } from './constants.js';
import { getParam } from './urlParams.js';

function isDit() {
    // store override
    const storeOverride = getParam('store');
    
    if(storeOverride) {
        return getConstant('ditLocations').indexOf(storeOverride) >= 0;
    }

    // check default store 
    return getConstant('ditLocations').indexOf(getConstant('defaultStore')) >= 0;
}

function convertTestData(devData) {

    const converted = {
        "price":{
            "data":[
            ]
        },
        "energy":{
            "data":[]
        }
    };

    const entries = devData.values;

    const alohaCodeCol = entries[0].indexOf('Aloha ID') > -1 ? entries[0].indexOf('Aloha ID') : 0;
    const profiseeCodeCol = entries[0].indexOf('Product Code') > -1 ? entries[0].indexOf('Product Code') : 1;
    const nameCol = entries[0].indexOf('Product Name') > -1 ? entries[0].indexOf('Product Name') : 2;
    const energyCol = entries[0].indexOf('KJs') > -1 ? entries[0].indexOf('KJs') : 5;
    const activeCol = entries[0].indexOf('Active') > -1 ? entries[0].indexOf('Active') : 4;
    // we expect all tiers to be one after the other
    const firstTierCol = entries[0].indexOf('D1-LOW') > -1 ? entries[0].indexOf('D1-LOW') : 7;
    const lastTierCol = entries[0].indexOf('LN9-TEMPHIGH') > -1 ? entries[0].indexOf('LN9-TEMPHIGH') : 23;

    // skip the first entry - headers
    for (let i = 1; i < entries.length; i++) {
        for (let f = firstTierCol; f <= lastTierCol; f++) {
            converted.price.data.push({
                "value": entries[i][f],
                "item": entries[i][profiseeCodeCol],
                "price Zone": entries[0][f],
            });
        }

        converted.energy.data.push({
            "code":entries[i][profiseeCodeCol],
            "name":entries[i][nameCol],
            "energy In KJ":entries[i][energyCol],
            "active":entries[i][activeCol]
        });
    }

    return converted;
}

function generateUniqueId() {
    return crypto.randomUUID();
}

function generateRandomString(startingChar = "", length = 5) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return startingChar + result;
}

function retryImage(path) {
    // Log the image element
    img.src = path; // Retry loading the image
}
/*
* expects a string like this YYYY-MM-DD
* returns the local timestamp not the UTC one
*/
function dateStringToTimestamp(dateString) {
    const parts = dateString.split("-");
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.getTime();
}

function getFileDepth() {
    // we know that all content files exist in a folder named content
    const path = window.location.pathname;

    const pathElems = path.split('/');
    const startIndex = pathElems.indexOf('content');

    if(startIndex < 0) { return ''; }
    
    let depth = '';

    for(let i = startIndex; i < pathElems.length; i++) {
        // for iframes
        if(pathElems[i] != '' && pathElems[i] != 'index.html') {
            depth += '../';
        }
    }

    return depth;
}

function contentType() {
    const urlPath = window.location.pathname;
    return urlPath.includes('4PL')
        ? 'pl4'
        : urlPath.includes('5PP')
            ? 'pp5'
            : urlPath.includes('4PP')
                ? 'pp5'
                : urlPath.includes('3PL')
                    ? 'pl3'
                    : urlPath.includes('DTM')
                        ? 'dtm'
                        : null;
}

export { isDit, retryImage, generateRandomString, generateUniqueId, convertTestData, dateStringToTimestamp, getFileDepth, contentType } ;