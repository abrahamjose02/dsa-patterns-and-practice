// The Time complexity is : O(n**3)
function ThreeSum(nums){ 
    let n = nums.length
    let result = []
    for(let i=0;i<n;i++){
        for(let j=i+1;j<n;j++){
            for(let k=j+1;k<n;k++){
                if(nums[i] + nums[j] + nums[k] === 0){
                    result.push([nums[i],nums[j],nums[k]])
                }   
            }
        }
    }
    return result
}

// The uniqueTriplet and Triplet seen : 
// Time complexity : O(n**2)
function ThreeSum(nums){
    let n = nums.length
    let result = []
    let uniqueTriplet = new Set()
    for(let i=0;i<n;i++){
        let set = new Set()
        for(let j=i+1;j<n;j++){
            let third = -(nums[i] + nums[j])
            if(set.has(third)){
                let triplet = [nums[i],nums[j],third]
                triplet.sort((a,b)=>a-b)
                let key = triplet.join(",")
                if(!uniqueTriplet.has(key)){
                    uniqueTriplet.add(key)
                    result.push(triplet)
                }
            }
            set.add(nums[j])
        }
    }
    return result
}


// The optimized method : 
// The sorting + Two pointers

function ThreeSum(nums){
    let n = nums.length
    let result = []
    nums.sort((a,b)=>a-b)
    let i=0;
    while(i < n-2){
        if(i > 0 && nums[i] === nums[i-1]){
            i++
            continue
        }
        let left = i+1
        let right = n-1
        while(left < right){
            let sum = nums[i] + nums[left] + nums[right]
            if(sum < 0){
                left++
            }
            else if(sum > 0){
                right--
            }
            else{
                result.push([nums[i],nums[left],nums[right]])
                left++
                right--

                while(left < right && nums[left] === nums[left-1]){
                    left++
                }

                while(left < right && nums[right] === nums[right+1]){
                    right--
                }
            }
        }
        i++
    }
    return result
}