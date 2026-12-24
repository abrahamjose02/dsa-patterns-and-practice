function ContainerWithMostWater(height){
    let n = height.length
    let area = 0
    let left = 0
    let right = n - 1
    let maxArea = 0
    while(left < right){
        let minHeight = Math.min(height[left],height[right])
        let width = right - left
        let currentArea = minHeight * width
        maxArea = Math.max(currentArea,maxArea)
        if(height[left] <= height[right]){
           left++
        }
        else{
            right--
        }
    }
    return maxArea
}

//Notes : 


// - Time complexity: O(n) — Every iteration moves exactly one pointer inward. 
// The initial distance is n-1, so there are exactly n-1 iterations.
// - Space complexity: O(1) — You use only a fixed number of variables, regardless of the input size.