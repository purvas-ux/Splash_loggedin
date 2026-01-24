const https = require('https');
const url = "https://cdn.contentful.com/spaces/8sq282kn6gkd/assets/57Ut8K9mixJxBGCzZ9VHcp?access_token=JTktYDhZsD8EtSgnq-f2FBC7iKOgZB-OfBfgL5Zky3s";

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        console.log(data);
    });
}).on('error', (err) => {
    console.error("Error: " + err.message);
});
