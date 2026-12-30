function image(oImg) {
    return `<div class="media-wrapper ${oImg.classes}" style="${oImg.styles} ${oImg.overrides}" data-anim-id="${oImg.animationId}" data-mod-type="image"><img src="${oImg.path}"/></div>`;
}

export { image }
