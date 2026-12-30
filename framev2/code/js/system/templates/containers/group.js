function group(ob, content) {
    return `<div class="group ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="group">${content}</div>`; 
}

export { group };