/*
 * Problem: Partition Array Into Three Parts With Equal Sum
 *
 * Intuition:
 * If the whole array can be divided into three equal-sum parts, the required
 * sum of each part must be totalSum / 3. Also, the total sum must be divisible
 * by 3; otherwise equal parts are impossible.
 *
 * Pattern:
 * Running Sum / Prefix Sum Partitioning. Scan once with a running sum and
 * reset it whenever it reaches sumPerPart. The array is valid when we reach
 * this target at least three times.
 *
 * Implementation:
 * 1. First pass: calculate the total sum.
 * 2. Return false immediately if the total is not divisible by 3.
 * 3. Calculate the sum each of the three parts should contain.
 * 4. Second pass: add elements to runningSum.
 * 5. Whenever runningSum equals sumPerPart, count a partition and reset it.
 * 6. Return true only when at least three partitions were found.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function PartitionArrayIntoThreePartsWithEqualSum(arr){
    let n = arr.length
    let prefixSum = 0
    let sumPerPart = 0
    for(let i=0;i<n;i++){
        prefixSum += arr[i]
    }
    if(prefixSum % 3 !== 0){
        return false
    }
    sumPerPart = prefixSum/3
    let runningSum = 0
    let partitions = 0
    for(let i=0;i<n;i++){
        runningSum += arr[i]
        if(runningSum === sumPerPart){
            partitions++
            runningSum = 0
        }
    }
    return partitions >=3
}