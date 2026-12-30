/*
    This is just so we have a something to rotate to to allow whatever is underneath to show without having to show and hide the entire thing.
    Useful for when you need a video or image to rotate with core menu.
*/

function blank(ob) {
    return `<div class="blank" style="" data-anim-id="${ob.animationId}" data-mod-type="blank"></div>`; 
}

export { blank };