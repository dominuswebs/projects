import { storeData } from './bootstrap.js'

function getProductName(productCode) {
    let o = storeData['energyData']['data'].find(obj => {
        return obj.code === productCode;
    });
    return o ? o.name : undefined;
}

function getProductEnergy(productCode) {
    let o = storeData['energyData']['data'].find(obj => {
        return obj.code === productCode;
    });
    return o ? Math.ceil(o['energy In KJ']) : undefined;
}

function getProductPrice(productCode) {
    let o = storeData['priceData']['data'].find(obj => {
        return obj['item'] === productCode && obj['price Zone'] === storeData['priceTier'].toUpperCase();
    });
    return o ? new Intl.NumberFormat('en-Au', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(o['value']) : 'X.XX';
}

function isProductSellable(productCode) {
        let o = storeData['energyData']['data'].find(obj => {
        return obj.code === productCode;
    });
    if(o) {
        return o.active === 'Y' ? true : false;
    } else {
        console.error("No product found for code " + productCode);
        return false;
    }
}

function getProduct(productCode) {

    if(productCode == "" || productCode == undefined) {
        return false;
    }

    const c = productCode.toUpperCase();

    // if product is not sellable, stop here
    if(!isProductSellable(c)) {
        return false;
    }

    let prod = {};
    prod.code = c;
    prod.name = getProductName(c);
    prod.energy = getProductEnergy(c);
    prod.price = getProductPrice(c);

    if( prod.name == undefined || 
        prod.energy == undefined || 
        prod.price == undefined ) {
        console.error(`No product with code: ${productCode} was found` );
        return false;
    }

    return prod;
}

export { getProduct, isProductSellable };