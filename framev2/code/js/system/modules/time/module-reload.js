import * as Validate from '../../../core/api/validate.js';
import * as Params from '../../../core/api/urlParams.js';

/*
{
    module: 'reload',
    data: {
        when: '17:00',
    },
}
*/

function timeStringToTimestamp(timeString) {
    const t = new Date();
    const timeStringSplit = timeString.split(":");
    t.setHours(timeStringSplit[0]);
    t.setMinutes(timeStringSplit[1]);
    t.setSeconds(0);
    return t.getTime();
}

function reload(data) {
    if(!Validate.validateTimeString(data.when || "")) {
        console.error("Invalid reload time string set. Use the 13:17 format.")
        return [];
    }

    // check it there is a time override
    const timeOverride = Params.getParam("time");
    if(timeOverride) {
        if(Validate.validateTimeString(timeOverride || "")) {
            
            const when = timeStringToTimestamp(data.when);
            
            const now = timeStringToTimestamp(timeOverride);

            if(now > when) {
                console.error("We are past the reload time. No need to do anything.")
                return false;
            } else {
                setTimeout(() => {
                    window.location.reload();
                }, when - now)
                console.log("reload set for " + (when - now));
            }

        } else {
            console.log("Invalid time override set. Use 24h format like this 13:37");
            return [];
        }  
    } else {
        const now = new Date().getTime();
        const when = timeStringToTimestamp(data.when);

        console.log(now, when);

        if(now > when) {
            console.error("We are past the reload time. No need to do anything.")
            return [];
        } else {
            setTimeout(() => {
                window.location.reload();
            }, when - now);
            console.log("reload set for " + (when - now));
            return [];
        }
    }
}

export { reload }