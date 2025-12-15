const readline = require("readline");
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.staout
});



let lines = [];

r1.on("line", (line)=>{
    lines.push(line.trim())
    if (lines.length == 3) {
        r1.close();
        solveMethod();

    }
})

function solveMethod(){

    let C = parseInt(lines[0]);

    let F = parseInt(lines[1]);

    let arr = lines[2].split(' ').map(Number);

    let left = 0;
    let right = Math.max(...lines[2])
    console.log(right)
    console.log(right)
    let result = 0

    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        console.log(mid)
        if (isOk(mid)) {
            result = mid
            right = mid - 1
        } else {
            left = mid  + 1 
        }
    }
    console.log(result)
    function isOk(num) {
        let t = F
        for (let i = 0 ; i < arr.length ; i++) {
            t = F - lines[i]
            if (t < 0) {
                return false
            }
            t += num
        }

        return true
    }
}