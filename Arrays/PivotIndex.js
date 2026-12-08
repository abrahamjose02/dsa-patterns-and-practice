function PivotIndex(nums){
    let n = nums.length
    let prefixSum = 0
    let pivotIndex = -1
    let leftSum = 0
    let rightSum = 0
    for(let i=0;i<n;i++){
        prefixSum += nums[i]
    }
    for(let i=0;i<n;i++){
        rightSum = prefixSum - nums[i] - leftSum
        if(leftSum === rightSum){
            pivotIndex = i
            return pivotIndex
        }
        leftSum += nums[i]
    }
    return pivotIndex
}

/*
 * Problem: Pivot Index
 *
 * Intuition:
 * A valid pivot has equal sums on both sides. If nums[i] is excluded from both
 * sides, then at any index i:
 * rightSum = totalSum - nums[i] - leftSum.
 * The moment leftSum and rightSum match, i is the pivot index.
 *
 * Pattern:
 * Prefix Sum / Running Sum. Maintain everything known to the left of the
 * current index and derive everything to the right from the total sum.
 *
 * Implementation:
 * 1. First pass: calculate the total sum of the array.
 * 2. Keep leftSum at zero for the first index.
 * 3. At each i, calculate rightSum using totalSum - nums[i] - leftSum.
 * 4. If leftSum equals rightSum, return i immediately.
 * 5. Otherwise add nums[i] to leftSum and continue.
 * 6. Return -1 if no pivot exists.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */