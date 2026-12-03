function maxScoreSightseeingPair(values){
    let n = values.length
    let maxLeft = values[0]
    let maxSum = 0
    for(let j=1;j<n;j++){
        let currentPari = maxLeft + (values[j] + j)
        maxSum = Math.max(maxSum,maxLeft)
        maxLeft = Math.max(maxSum,(values[j] + j))
    }
    return maxSum
}

//Notes : 

// My mistakes:
// - Assumed two pointers without a valid elimination strategy.
// - Confused running maximum with cumulative sum.
// - Confused the best left contribution with the global pair score.
// - Failed to maintain the eligible index constraint initially.

// Key takeaway:

// Maintain the maximum previous contribution instead of repeatedly searching previous elements.

// Update order:

// Calculate current pair → Update global maximum → Update running maximum.

// Invariant: Before processing j, maxLeft represents the maximum of values[i] + i for all i < j.