function vector(oVec) {    
    return `<div class="media-wrapper ${oVec.classes}" style="${oVec.styles} ${oVec.overrides}" data-anim-id="${oVec.animationId}" data-mod-type="vector"><img src="${oVec.path}"/></div>`;
}

export { vector }