let express = require('express');
let app = express();


let instruments = {
    "data" : [
        {
            name: "guitar",
            family: "string",
            invented: "1500s"
        },
        {
            name: "piano",
            family: "keyboard",
            invented: "1700s"
        },
        {
            name: "flute",
            family: "woodwind",
            invented: "900s"
        },
        {
            name: "drums",
            family: "percussion",
            invented: "5000 BC"
        },
        {
            name: "violin",
            family: "string",
            invented: "1500s"
        },
        {
            name: "trumpet",
            family: "brass",
            invented: "1500s"
        },
        {
            name: "saxophone",
            family: "woodwind",
            invented: "1840s"
        },
        {
            name: "cello",
            family: "string",
            invented: "1600s"
        },
        {
            name: "clarinet",
            family: "woodwind",
            invented: "1700s"
        },
        {
            name: "trombone",
            family: "brass",
            invented: "1400s"
        }
    ]
}

app.get('/data', (request, response) => {
    response.json(instruments);
})

app.get('/instruments/:instrument', (req, res) => {
    console.log(req.params.instrument);
    let user_sign = req.params.instrument;
    let user_obj;
    for (let i=0; i<instruments.data.length; i++) {
        if (user_sign == instruments.data[i].name) {
                user_obj = instruments.data[i];
        }
    }
    console.log(user_obj);

    if (user_obj) {
        res.json(user_obj);
    } else {
        res.json("instrument not found");
    }
})

app.use('/' , express.static('public'));


app.get('/about', (request, response) => {
    response.send("This is an about page");
})

app.listen(3000, () => {
    console.log("app is listening at local host 3000")
})