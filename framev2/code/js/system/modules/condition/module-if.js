import { validateCondition, executeCondition } from "../../../core/api/conditions.js"

function moduleIf(oData) {

    if (!validateCondition(oData)) {
        return false;
    }
    
    const res = executeCondition(oData);
    
    if (typeof res == "object") {
        // something went wrong
        console.error(res.message)
        return false
    } else if (res) {
        return oData.ifTrue.length > 0 ? oData.ifTrue : ""
    } else {
        return oData.ifFalse.length > 0 ? oData.ifFalse : ""
    }
}

function evaluateCondition(oData) {
    // validate type
    if (
        !Validate.validateProperty(oData.type) ||
        typeMapping[oData.type] == undefined
    ) {
        console.error(`oData.type does not exist`)
        return false
    }

    // validate condition
    if (!Validate.validateProperty(oData.condition) || oData.condition == "") {
        console.error(`There is no condition.`)
        return false
    }

    return typeMapping[oData.type](oData.condition)
}

export { moduleIf, evaluateCondition }