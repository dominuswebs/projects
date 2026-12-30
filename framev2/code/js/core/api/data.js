async function getJson(location) {

    const delay= ms => new Promise(resolve => setTimeout(resolve, ms));
    
    let tries = 0;

    while(tries < 3) {
        try {
            let response = await fetch(location);

            if (!response.ok) {
                console.error("Bad response. Retrying in 5 seconds.")
            } else {
                const json = await response.json();
                return json;
            }
        } catch (error) {
            console.error(error.message);
            console.error("Retrying in 5 seconds.")
        }
        await delay(5000);
        tries++;
    }

    return false;
}

async function getXml(location) {
    try {
        const response = await fetch(location);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const xml = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xml, 'text/xml');
        return xmlDoc;
    } catch (error) {
        console.error(error.message);
        return false;
    }
}

export { getJson, getXml };