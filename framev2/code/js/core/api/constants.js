import { getFileDepth } from './util.js';

const constants = {
    // default url parameters
    'defaultStore': 'DIT4PL',
    'defaultTier': 'D4-MIDHIGH',
    'defaultTags': [],
    'ditLocations': [
        'DIT4PL',
        'DIT5PP',
        'DITDTM',
        'DIT5PP3x5',
        'DIT4PL1x4'
    ],
    'online': true,
    'checkForDDMBUpdates': false,
    'updateInterval': 600, // in seconds
    'externalEnergyUrl': 'https://pp.ddmb.au/profisee/rest/v1/Records/Item_item/?PageNumber=1&PageSize=500&DbaFormat=0&CountsOnly=false&auth=019166f0-80e6-75cf-8f67-0bbf4f9788d7',
    'externalPriceUrl': 'https://pp.ddmb.au/profisee/rest/v1/Records/Price_Price?PageNumber=1&PageSize=5500&DbaFormat=0&CountsOnly=false&auth=019166f0-80e6-75cf-8f67-0bbf4f9788d7',
    // combines price and energy files - activate with __dev__ tag
    'devDataUrl': 'https://data.ddmb.au/v4/spreadsheets/11erycq-YopOQ8iZQZwC8hkyD2JFzoAyxYzIOn1Q7_QY/values/Main',
    'dataPath': `${getFileDepth()}code/js/data/`,
    'mediaPath': `${getFileDepth()}assets/`,
    'imageExtension': '.png',
    'videoExtension': '.webm',
    'vectorExtension': '.svg',
}

function getConstant(constant) {
    return constants[constant];
}

export { getConstant };