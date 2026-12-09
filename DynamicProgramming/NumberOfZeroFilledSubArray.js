function NumberOfZeroFilledSubArray(nums){
    let n = nums.length
    let dp = new Array(n).fill(0)
    dp[0] = nums[0] === 0 ? 1 : 0
    let total = dp[0]
    for(let i =1;i<n;i++){
        if(nums[i]=== 0){
            dp[i] = dp[i-1] + 1
            total += dp[i]
        }
        else{
            dp[i] = 0
        }
    }
    return total
}