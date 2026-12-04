function numSub(s){
    let n = s.length
    let count = 0
    let total = 0
    for(let i=0;i<n;i++){
        if(s[i] === "1"){
            count++
            total += count
        }
        else{
            count = 0
        }
    }
    return total % (10 ** 9 + 7)
}