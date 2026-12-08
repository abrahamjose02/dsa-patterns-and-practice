/*
 * Problem: Minimum Average Difference
 *
 * Intuition:
 * At each split index i, the answer depends on two averages:
 * - the left subarray is arr[0...i]
 * - the right subarray is arr[i+1...n-1]
 * A prefix sum lets us calculate the right sum directly for every split
 * without rescanning the remaining array.
 *
 * Pattern:
 * Prefix Sum + One-Pass Split Evaluation. Build the total once, then maintain
 * leftSum while moving the split from left to right. The suffix sum is always
 * totalSum - leftSum.
 *
 * Implementation:
 * 1. First pass: calculate the complete array sum.
 * 2. Second pass: add nums[i] to leftSum.
 * 3. Calculate rightSum as prefixSum - leftSum.
 * 4. Integer-divide both sums by their subarray sizes and take the absolute
 *    difference. For the last index, the right side is empty and its average is 0.
 * 5. Update the minimum index whenever a smaller difference is found.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function MinimumAverageDifference(nums){
    let n = nums.length
    let prefixSum = 0
    for(let i=0;i<n;i++){
        prefixSum += nums[i]
    }
    let leftSum = 0
    let rightSum = 0
    let leftAverage = 0
    let rightAverage = 0
    let averageDiff = 0
    let minAverageDiff = Infinity
    let minAverageIndex = 0
    for(let i=0;i<n;i++){
        leftSum += nums[i]
        rightSum = prefixSum - leftSum
        leftAverage = Math.floor(leftSum / (i+1))
        rightAverage = (n-i-1 === 0) ? 0 : Math.floor(rightSum/(n-i-1))
        averageDiff = Math.abs(leftAverage - rightAverage)
        if(averageDiff < minAverageDiff){
            minAverageDiff = averageDiff
            minAverageIndex = i
        }
    }
    return minAverageIndex
}