function PartitionArrayIntoDisjointIntervals(nums){
    let n = nums.length
    let prefixMax = new Array(n)
    prefixMax[0] = nums[0]
    for(let i=1;i<n;i++){
        prefixMax[i] = Math.max(prefixMax[i-1],nums[i])
    }
    let suffixMin = new Array(n)
    suffixMin[n-1] = nums[n-1]
    for(let i=n-2;i>=0;i--){
        suffixMin[i] = Math.min(suffixMin[i+1],nums[i])
    }
    for(let i=0;i<n-1;i++){
        if(prefixMax[i] <= suffixMin[i+1]){
            return (i+1)
        }
    }
    return -1
}

//The above solution has the a Space Complexity of O(n) with both the suffix and prefix array

// Below is the optimal solution with leftMax,MaxSoFar,partitionEnd as well : 

function PartitionArrayIntoDisjointIntervals(nums){
    let n = nums.length
    let leftMax = nums[0]
    let maxSoFar = nums[0]
    let partitionEnd = 0
    for(let i=1;i<n;i++){
        maxSoFar = Math.max(maxSoFar,nums[i])
        if(nums[i] < leftMax){
            partitionEnd = i
            leftMax = maxSoFar
        }
    }
    return partitionEnd + 1
}