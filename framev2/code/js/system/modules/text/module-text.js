import * as TextTemplate from "../../templates/text/text.js"
import * as Validate from "../../../core/api/validate.js"
import { executeModule } from "../../../core/api/render.js"
import { processElement } from "../../../core/api/element.js"
import { getProduct } from "../../../core/api/product.js"

function returnExtras(extras) {
    let textExtras = ``

    if (extras.length > 0) {
        for (let extra of extras) {
            textExtras += executeModule(extra)
        }
    }

    return textExtras
}

function textGeneric(oCfg) {

    const tConfig = processElement(oCfg)
    
    const extras = Validate.validateProperty(oCfg.extras)
        ? returnExtras(oCfg.extras)
        : ``
    
    tConfig.text = oCfg.text

    return TextTemplate.textGeneric(tConfig, extras)
}

function textPriceFormat(oCfg) {

    const cConfig = processElement(oCfg)

    const extras = Validate.validateProperty(oCfg.extras)
        ? returnExtras(oCfg.extras)
        : ``

    if (oCfg.price) {
        let price = new Intl.NumberFormat("en-Au", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(oCfg.price)
        price = price.split(".")
        cConfig.dollars = price[0]
        cConfig.cents = price[1]

        return TextTemplate.textPriceFormat(cConfig, extras)
    }

    let pData = getProduct(oCfg.code)

    if (!pData) {
        return false
    }

    let price = pData.price.split(".")

    cConfig.dollars = price[0]
    cConfig.cents = price[1]

    return TextTemplate.textPriceFormat(cConfig, extras)
}

function textEnergyFormat(oCfg) {

    const cConfig = processElement(oCfg)

    const extras = Validate.validateProperty(oCfg.extras)
        ? returnExtras(oCfg.extras)
        : ``

    if (oCfg.energy) {
        cConfig.energy = oCfg.energy
        return TextTemplate.textEnergyFormat(cConfig, extras)
    }

    let pData = getProduct(oCfg.code)

    if (!pData) {
        return false
    }

    cConfig.energy = pData.energy

    return TextTemplate.textEnergyFormat(cConfig, extras)
}

export {
    textGeneric,
    textPriceFormat,
    textEnergyFormat
}
