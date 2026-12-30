function textGeneric(ob, contents) {
  return `<div class="text generic ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="text">${ob.text} ${contents}</div>`
}

function textPriceFormat(ob, contents) {
  return `<div data-code="${ob.code}" data-name="${ob.name}" class="text price ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="price">
        <span class="dollars">${ob.dollars}</span><span class="cents">.${ob.cents}</span>
        ${contents}
    </div>`
}

function textEnergyFormat(ob, contents) {
  return `<div data-code="${ob.code}" data-name="${ob.name}" class="text energy ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="energy">
        <span class="energy-value">${ob.energy}</span><span class="energy-unit">kJ</span>
        ${contents}
    </div>`
}

export {
  textGeneric,
  textPriceFormat,
  textEnergyFormat
}
