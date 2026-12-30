import { convertTestData } from './util.js';
import { getJson } from './data.js';
import { getConstant } from './constants.js';
import { getScreenConfiguration} from './screen.js';

export async function loadData() {
    // this will load all the parameters passed via the url 
    // store number, price zone, tags
    const screenConfig = getScreenConfiguration();

    let energyData, priceData, productData = false;
        
    // load online test data
    if(screenConfig.tags.includes('__dev__')) {
        productData = await getJson(getConstant('devDataUrl'));
        productData = convertTestData(productData);

        energyData = productData.energy;
        priceData = productData.price;

    } else {
        energyData = await getJson(getConstant('externalEnergyUrl'));
        priceData = await getJson(getConstant('externalPriceUrl'));
    }

    return {
        'eData':energyData,
        'pData':priceData,
        'pTier':screenConfig.tier,
        'store':screenConfig.store,
        'tags':screenConfig.tags
    }
};
