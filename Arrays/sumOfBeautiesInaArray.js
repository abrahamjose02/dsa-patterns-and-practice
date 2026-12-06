function sumOfBeauties(nums){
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
    let beauty = 0
    for(let i=1;i<n-1;i++){
        if(prefixMax[i-1] < nums[i] && nums[i] < suffixMin[i+1]){
            beauty += 2
        }
        else if(nums[i-1] < nums[i] && nums[i] < nums[i+1]){
            beauty += 1
        }
        else{
            beauty += 0
        }
    }
    return beauty
}