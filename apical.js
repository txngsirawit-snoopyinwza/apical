const express = require("express")
const cors = require("cors")

const app = express();

app.use(express.json());
app.use(cors());

app.get("/" , (req,res) => {
    let n1 = req.query.n1
    let n2 = req.query.n2
    let op = req.query.op

    if (n1 === "" || n2 === "" ) {
        return res.status(400).json({ error: "Enter the number"})
    }

    if (isNaN(n1) || isNaN(n2)) {
        return res.status(400).json({error: "Only number"})
    }

    n1=parseFloat(n1)
    n2=parseFloat(n2)
    
    let Ans = 0

    if (op == "+"){
        Ans = n1 + n2
    }
    else if (op == "-"){
        Ans = n1 - n2
    }
    else if (op == "*"){
        Ans = n1 * n2
    }
    else if (op == "/"){
        Ans = n1 / n2
    }

    res.json({
        n1:n1,
        n2:n2,
        op:op,
        result:Ans
    })
})

    app.listen(3000, () => {
        console.log("server start")
    })
