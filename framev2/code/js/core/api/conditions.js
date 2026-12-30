import * as Validate from "./validate.js"
import { dateStringToTimestamp } from "./util.js"
import * as Params from "./urlParams.js"
import { storeData } from "./bootstrap.js"
import { isProductSellable } from "./product.js"

// supported types
const typeMapping = {
    isStore: isStore,
    isPriceZone: isPriceZone,
    isBeforeDate: isBeforeDate,
    isAfterDate: isAfterDate,
    isBetweenDates: isBetweenDates,
    isSellable: isSellable,
    isBeforeTime: isBeforeTime,
	isAfterTime: isAfterTime,
    isBetweenTimes: isBetweenTimes,
    anyTag: anyTag,
    allTags: allTags,
    noTags: noTags
}

function isStore(stores) {
    if (Array.isArray(stores)) {
        return stores.indexOf(storeData.store) != -1
    } else {
        // string or number
        return stores == storeData.store
    }
}

function isPriceZone(zones) {
    if (Array.isArray(zones)) {
        return zones.indexOf(storeData.priceZone) != -1
    } else {
        // string or number
        return zones == storeData.priceZone
    }
}

function isSellable(code) {
    return isProductSellable(code.toUpperCase())
}

function anyTag(tags) {

    if (!Array.isArray(tags)) {
        return { message: "Tags condition needs to be an array" }
    }

    for (const tag of tags) {
        if (storeData.tags.includes(tag.toLowerCase())) {
            return true
        }
    }

    return false
}

function allTags(tags) {
    if (!Array.isArray(tags)) {
        return { message: "Tags condition needs to be an array" }
    }

    for (const tag of tags) {
        if (!storeData.tags.includes(tag.toLowerCase())) {
            return false
        }
    }

    return true
}

function noTags(tags) {
    if (!Array.isArray(tags)) {
        return { message: "Tags condition needs to be an array" }
    }

    for (const tag of tags) {
        if (storeData.tags.includes(tag.toLowerCase())) {
            return false
        }
    }

    return true
}

function isAfterDate(date) {

    if (Validate.validateDateString(date)) {
        let now

        if (Params.hasParam("date")) {
            if (Validate.validateDateString(Params.getParam("date"))) {
                now = dateStringToTimestamp(Params.getParam("date"))
            }
        } else {
            now = new Date()
        }

        const cDate = dateStringToTimestamp(date)

        return now >= cDate
    } else {
        return { message: "Date string not valid" }
    }
}

function isBeforeDate(date) {
    if (Validate.validateDateString(date)) {
        let now

        if (Params.hasParam("date")) {
            if (Validate.validateDateString(Params.getParam("date"))) {
                now = dateStringToTimestamp(Params.getParam("date"))
            }
        } else {
            now = new Date()
        }

        const cDate = dateStringToTimestamp(date)

        return cDate > now
    } else {
        return { message: "Date string not valid" }
    }
}

function isBetweenDates(dates) {
    if(!Array.isArray(dates) || dates.length != 2) {
        return { message: 'Invalid dates set on if module. Use an array of 2 dates in this format YYYY-MM-DD' };
    }
    // before date[1]
    // after date[0]
    return (isAfterDate(dates[0]) && isBeforeDate(dates[1]));

}

function isBeforeTime(time) {
	// validate time string in condition
	if (!Validate.validateTimeString(time || '')) {
		return { message: 'Invalid time string set on if module. Use 24h format like this 13:37' };
	}
	// check if time param is set and is valid
	const timeOverride = Params.getParam('time');
	if (timeOverride) {
		if (Validate.validateTimeString(timeOverride || '')) {
			const timeSplit = time.split(':');
			const timeOverrideSplit = timeOverride.split(':');
			return timeSplit[0] > timeOverrideSplit[0] || (timeSplit[0] == timeOverrideSplit[0] && timeSplit[1] > timeOverrideSplit[1]);
		} else {
			return { message: 'Invalid time override set. Use 24h format like this 13:37, not ' + timeOverride };
		}
	} else {
		const now = new Date();
		const timeSplit = time.split(':');
		return timeSplit[0] > now.getHours() || (timeSplit[0] == now.getHours() && timeSplit[1] > now.getMinutes());
	}
}

function isAfterTime(time) {
	// validate time string in condition
	if (!Validate.validateTimeString(time || '')) {
		return { message: 'Invalid time string set on if module. Use 24h format like this 13:37' };
	}
	// check if time param is set and is valid
	const timeOverride = Params.getParam('time');
	if (timeOverride) {
		if (Validate.validateTimeString(timeOverride || '')) {
			const timeSplit = time.split(':');
			const timeOverrideSplit = timeOverride.split(':');
			return timeSplit[0] < timeOverrideSplit[0] || (timeSplit[0] == timeOverrideSplit[0] && timeSplit[1] <= timeOverrideSplit[1]);
		} else {
			return { message: 'Invalid time override set. Use 24h format like this 13:37' };
		}
	} else {
		const now = new Date();
		const timeSplit = time.split(':');
		return timeSplit[0] < now.getHours() || (timeSplit[0] == now.getHours() && timeSplit[1] <= now.getMinutes());
	}
}

function isBetweenTimes(times) {

    if(!Array.isArray(times) || times.length != 2) {
        return { message: 'Invalid times set on if module. Use 2 24h format like this 13:37 in an array.' };
    }
	// validate start time string in condition
	if (!Validate.validateTimeString(times[0] || '')) {
		return { message: 'Invalid time string set on if module. Use 24h format like this 13:37' };
	}
    // validate end time string in condition
	if (!Validate.validateTimeString(times[1] || '')) {
		return { message: 'Invalid time string set on if module. Use 24h format like this 13:37' };
	}

	const startSplit = times[0].split(':');
    const endSplit = times[1].split(':');

    if(startSplit[0] > endSplit[0] || 
        (startSplit[0] == endSplit[0] && startSplit[1] > endSplit[1])
    ) {
        return { message: 'Start time is later than end time' };
    }

	// check if time param is set and is valid
	const timeOverride = Params.getParam('time');
	if (timeOverride) {
		if (Validate.validateTimeString(timeOverride || '')) {
			const timeOverrideSplit = timeOverride.split(':');
            return (startSplit[0] < timeOverrideSplit[0] || (startSplit[0] == timeOverrideSplit[0] && startSplit[1] < timeOverrideSplit[1])) 
            && (endSplit[0] > timeOverrideSplit[0] || (endSplit[0] == timeOverrideSplit[0] && endSplit[1] > timeOverrideSplit[1]));
		} else {
			return { message: 'Invalid time override set. Use 24h format like this 13:37' };
		}
	} else {
		const now = new Date();
		return (startSplit[0] < now.getHours() || (startSplit[0] == now.getHours() && startSplit[1] < now.getMinutes())) 
            && (endSplit[0] > now.getHours() || (endSplit[0] == now.getHours() && endSplit[1] > now.getMinutes()));
	}
}

function validateCases(data) {
    return Validate.validateProperty(data.cases) && Array.isArray(data.cases);
}

function validateCondition(data) {
    // validate type
    if (
        !Validate.validateProperty(data.type) ||
        typeMapping[data.type] == undefined
    ) {
        console.error(`${data.type} is not a valid condition type`)
        return false
    }

    // validate condition
    if (!Validate.validateProperty(data.condition) || data.condition == "") {
        console.error(`No valid condition was found`)
        return false
    }

    return true;
}

function executeCondition(data) {
    return typeMapping[data.type](data.condition)
}

export { isBeforeTime, isAfterTime, isBetweenTimes, isAfterDate, isBeforeDate, isBetweenDates, validateCondition, executeCondition, validateCases }