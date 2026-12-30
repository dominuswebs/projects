import { getConstant } from "../../../core/api/constants.js"
import { processElement } from "../../../core/api/element.js"
import * as Image from "../../templates/media/image.js"
import { validatePath, validateProperty } from '../../../core/api/validate.js';

function moduleImage(oData) {

  let imgOb = processElement(oData)

  const folder = validateProperty(oData.folder) && validatePath(oData.folder) || ""

  // Create full path with appropriate folder
  imgOb.path =
    getConstant("mediaPath") +
    folder +
    oData.name +
    getConstant("imageExtension")
  return Image.image(imgOb)
}

export { moduleImage }
