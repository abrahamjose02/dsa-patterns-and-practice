function bestClosingTime(customers){
    let n = customers.length
    let penalty = 0
    for(let i=0;i<n;i++){
        if(customers[i] === "Y"){
            penalty++
        }
    }
    let minPenalty = penalty
    let bestClosingHour = 0
    for(let i=0;i<n;i++){
        if(customers[i] === "Y"){
            penalty--
        }
        else{
            penalty++
        }
        if(penalty < minPenalty){
            minPenalty = penalty
            bestClosingHour = i + 1
        }
    }
    return bestClosingHour
}