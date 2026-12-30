function iframe(ob) {
    return `<iframe class="iframe ${ob.classes}" style="${ob.styles} ${ob.overrides}" data-anim-id="${ob.animationId}" data-mod-type="iframe" src="${ob.src}"></iframe>`; 
}

export { iframe };