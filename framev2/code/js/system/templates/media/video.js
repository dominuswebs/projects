function video(oVid) {    
    return `<div class="media-wrapper ${oVid.classes}" style="${oVid.styles} ${oVid.overrides}" data-anim-id="${oVid.animationId}" data-mod-type="video">
        <video src="${oVid.path}" loop muted autoplay/
    ></div>`;
}

export { video };