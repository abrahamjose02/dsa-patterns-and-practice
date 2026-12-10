function NumberOfWaysToSplitArray(nums){
    let n = nums.length
    let countValid = 0
    let prefixSum = 0
    let suffixSum =0
    let totalSum = 0
    for(let i=0;i<n;i++){
        totalSum += nums[i]
    }
    for(let i=0;i<n-1;i++){
        prefixSum += nums[i]
        suffixSum = totalSum - prefixSum
        if(prefixSum >= suffixSum){
            countValid++
        }
    }
    return countValid
}


// Another method of solving is : with the logic
function NumberOfWaysToSplitArray(nums){
    let n = nums.length
    let countValid = 0
    let prefixSum = 0
    let totalSum = 0
    for(let i=0;i<n;i++){
        totalSum += nums[i]
    }
    for(let i=0;i<n-1;i++){
        prefixSum += nums[i]
        if(2 * prefixSum >= totalSum){
            countValid++
        }
    }
    return countValid
}