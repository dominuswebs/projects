function section(ob, content) {    
    return `<div class="section ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="section">${content}</div>`; 
}

export { section };