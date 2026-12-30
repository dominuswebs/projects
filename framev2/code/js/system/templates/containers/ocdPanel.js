function ocdPanel(ob) {
    return `<iframe id="ocd-overlay" style="${ob.styles}" data-mod-type="ocd" src="${ob.src}"></iframe>`; 
}

export { ocdPanel };