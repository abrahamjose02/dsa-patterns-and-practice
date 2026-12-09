function countAlternatingSubArray(nums){
    let n = nums.length
    let dp = new Array(n).fill(0)
    dp[0] = 1

    let total = dp[0]
    for(let i=1;i<n;i++){
        if(nums[i] !== nums[i-1]){
            dp[i] = dp[i-1] + 1
        }
        else{
            dp[i] = 1
        }
        total += dp[i]
    }
    return total
}