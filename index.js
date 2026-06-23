document.getElementById("calculate").addEventListener("click", calculate)

async function calculate() {
    let n1 = document.getElementById("num1").value
    let n2 = document.getElementById("num2").value
    let op = document.getElementById("operator").value

   const response = await fetch("http://localhost:3000/?n1=4&n2=5&op=%2B")
   const data = await response.json()

   if(data.result !== undefined) {
    document.getElementById("result").innerText = "answer" + data.result
   }
   else{
        document.getElementById("result").innerText = data.error
   }
}