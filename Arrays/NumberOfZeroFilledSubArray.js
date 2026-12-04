function ZeroFilledSubarray(nums){
    let n = nums.length
    let count = 0
    let total = 0
    for(let i=0;i<n;i++){
        if(nums[i] === 0){
            count++
            total += count
        }
        else{
            count=0
        }
    }
    return total
}