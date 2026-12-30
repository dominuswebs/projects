import * as Validate from "./validate.js"

function paddingReposition(styles) {
    
    if(Array.isArray(styles.padding)) {

        if(styles.padding.length == 4) {
            // 1st->top / 2nd-> right / 3rd->bottom / 4th-> left 
            if(Validate.validateProperty(styles.top)) {
                styles.top -= `${styles.padding[0]}`
            } else {
                styles.top = `-${styles.padding[0]}`
            }

            if(Validate.validateProperty(styles.left)) {
                styles.left -= `${styles.padding[3]}`
            } else {
                styles.left = `-${styles.padding[3]}`
            }

        } else {
            // 1st top/bottom
            // 2nd left/right
            if(Validate.validateProperty(styles.top)) {
                styles.top -= `${styles.padding[0]}`
            } else {
                styles.top = `-${styles.padding[0]}`
            }

            if(Validate.validateProperty(styles.left)) {
                styles.left -= `${styles.padding[1]}`
            } else {
                styles.left = `-${styles.padding[1]}`
            }

        }
    } else {
        if(Validate.validateProperty(styles.top)) {
            styles.top -= `${styles.padding}`
        } else {
            styles.top = `-${styles.padding}`
        }

        if(Validate.validateProperty(styles.left)) {
            styles.left -= `${styles.padding}`
        } else {
            styles.left = `-${styles.padding}`
        }
    }
}

function overrideStyles(overrides) {
    let overrideString = ""

    for (const property in overrides) {
        overrideString += `${property}: ${overrides[property]}; `
    }

    return overrideString
}

function processStyles(styles) {
    let processedStyles = ""

    for (const key in styles) {
        let processed = processStyle(key, styles[key])
        if (processed) {
            processedStyles += processed + "; "
        }
    }

    return processedStyles
}

function processStyle(key, value) {
    switch (key) {
        case "top":
        case "bottom":
        case "left":
        case "right":
            return `${key}:${Validate.validatePosition(value)}px`
        case "padding":
            return `padding:${Validate.validatePadding(value)}`
        case "radius":
            return `border-radius:${Validate.validatePadding(value)}`
        case "width":
        case "height":
            const res = Validate.validateSize(value)
            if (res) {
                return `${key}:${res}px`
            } else {
                return res
            }
        case "scale":
            return `${key}:${Validate.validateScale(value)}`
        case "layer":
            return `z-index:${Validate.validateLayer(value)}`
        case "rotate":
            return `rotate:${Validate.validateRotation(value)}deg`
        case "position":
            return `position:${Validate.validatePositionType(value)}`
        case "size":
            return `font-size:${Validate.validateSize(value)}px`
        default:
            return `${key}: ${value}; `
    }
}

function processElement(eData) {
    
    const elem = {}

    elem.classes = Validate.validateProperty(eData.classes) 
        ? eData.classes 
        : ""

    // to simplify this we will handle the padding reposition before setting the styles since we are dealing with integers
    if (elem.classes.includes('product-callout') && 
        Validate.validateProperty(eData.styles.padding) &&
        Validate.validatePadding(eData.styles.padding)
    ){
        // update eData object
        paddingReposition(eData.styles);
    }

    elem.styles = Validate.validateProperty(eData.styles)
        ? processStyles(eData.styles).trim()
        : ""

    elem.overrides = Validate.validateProperty(eData.overrides)
        ? overrideStyles(eData.overrides)
        : ""
    elem.animationId = Validate.validateProperty(eData.animationId)
        ? eData.animationId
        : ""
    // add code here
    elem.code = Validate.validateProperty(eData.code) 
        ? eData.code
        : ""


    return elem
}

export { processElement, overrideStyles }