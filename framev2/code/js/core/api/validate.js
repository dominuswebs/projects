function validatePosition(pos) {
	if (isNaN(pos)) {
		return 0;
	} else {
		return pos;
	}
}

function validatePadding(pad) {
	if (Array.isArray(pad) && pad.length > 0) {
		
        let padding = "";
        
        pad.forEach(p => {
            padding += `${p}px `;
        });

        return padding.trim();

	} else if(!isNaN(pad)){
		return `${pad}px`;
	} else {
        return false;
    }
}

function validatePositionType(pos) {
	if (pos.toLowerCase() == 'absolute') {
		return 'absolute';
	} else {
		return 'relative';
	}
}

function validateLayer(layer) {
	if (isNaN(layer)) {
		return 10;
	} else {
		return layer;
	}
}

function validateSize(size) {
	if (isNaN(size) || size < 1) {
		return false;
	} else {
		return size;
	}
}

function validateScale(scale) {
	if (isNaN(scale)) {
		return 1;
	} else {
		return scale;
	}
}

function validateRotation(rotation) {
	if (isNaN(rotation)) {
		return 0;
	} else {
		return rotation;
	}
}

function validateProperty(o) {
	if (o != undefined) {
		return true;
	}
	return false;
}

function validateTimeString(string) {
	const timeReg = /^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;
	return (string.match(timeReg) || []).length > 0;
}

function validateDateString(string) {
	let date = new Date(string);

	if (Number.isNaN(Date.parse(date))) {
		return false;
	}
	return true;
}

function validatePath(path) {
	if (!path.startsWith('/')) {
		path = '/' + path;
	}

	if (!path.endsWith('/')) {
		path = path + '/';
	}

	const regex = /^(\/[\w\-_]+)+\/?$/;
	if (regex.test(path)) {
		return path;
	}

	return false;
}

export { validatePosition, validatePadding, validateTimeString, validatePositionType, validateRotation, validateSize, validateScale, validateLayer, validateProperty, validateDateString, validatePath };
