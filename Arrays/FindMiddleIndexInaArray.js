function FindMiddleIndexInaArray(nums){
    let n = nums.length
    let totalSum = 0
    let prefixSum = 0
    let middleIndex = -1
    for(let i=0;i<n;i++){
        totalSum += nums[i]
    }
    for(let i=0;i<n;i++){
        let rightSum = totalSum - nums[i] - prefixSum
        if(prefixSum === rightSum){
            middleIndex = i
            return middleIndex
        }
        prefixSum += nums[i]
    }
    return middleIndex
}