let ts = null;

function initTimeSync() {
    
    if(!ts) {
        ts = timesync.create({
            server: 'https://time.ddmb.au/timesync',
            interval: Math.floor(Math.random() * (360000 + 1)) + 360000, // resyncs every 6-12 mins
            delay: 4000,
            repeat: 5,
            timeout: 5000,
        });

        ts.on('change', offset => {
            console.log('Time offset changed:', offset);
        });
    } 

    return ts;
}

export { initTimeSync };
