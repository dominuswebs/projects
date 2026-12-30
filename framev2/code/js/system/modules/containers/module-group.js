import * as Render from "../../../core/api/render.js"
import { group } from "../../templates/templates.js"
import { processElement } from "../../../core/api/element.js"

function groupContainer(oCfg) {
  if (oCfg.modules.length == 0) {
    return false
  }

  const gConfig = processElement(oCfg)

  const groupContent = Render.generateContent(oCfg.modules)

  return group(gConfig, groupContent)
}

export { groupContainer }
