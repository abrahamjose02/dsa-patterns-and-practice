function countAlternatingSubArray(nums){
    let n = nums.length
    let count = 1
    let total = 1
    for(let i=0;i<n-1;i++){
        if(nums[i] !== nums[i+1]){
            count++
        }
        else{
            count = 1
        }
        total += count
    }
    return total
}