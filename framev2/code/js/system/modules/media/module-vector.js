import { getConstant } from "../../../core/api/constants.js"
import { processElement } from "../../../core/api/element.js"
import * as Vector from "../../templates/media/vector.js"
import { validatePath, validateProperty } from '../../../core/api/validate.js';

function moduleVector(oData) {
    let vecOb = processElement(oData)

    const folder = validateProperty(oData.folder) && validatePath(oData.folder) || getConstant("assetFolders")[assetTime] || ""

    // Create full path with appropriate folder
    vecOb.path =
        getConstant("mediaPath") +
        folder +
        oData.name +
        getConstant("vectorExtension")
    return Vector.vector(vecOb)
}

export { moduleVector }