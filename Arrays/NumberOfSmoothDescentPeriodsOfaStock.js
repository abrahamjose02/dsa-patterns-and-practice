function getDescentPeriods(nums){
    let n = prices.length
    let count = 1
    let total = 1
    for(let i=1;i<n;i++){
        if((prices[i-1] - prices[i] === 1)){
            count++
        }
        else{
            count = 1
        }
        total += count
    }
    return total
}