function hasParam(name) {
    return getAll()[name] !== undefined;
}

function getAll() {
    const oParams = {};
    let params = window.location.search.substring(1);
    if (params) {
        params.split('&').forEach((param) => {
            let res = param.split('=');
            if (res[0]) {
                if(res[0] == 'tags' && oParams['tags']) {
                    oParams['tags'] = oParams['tags'].slice(0, -1) + ',' + res[1].slice(1);
                } else {
                   oParams[res[0]] = res[1]; 
                }
            }
        });
    }

    return oParams;
}

function getParam(name) {
    return hasParam(name) ? getAll()[name] : false;
}

export { getParam, hasParam };

