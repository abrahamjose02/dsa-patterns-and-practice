// Time complexity is : O(n**2)
function productExceptSelf(nums){
    let result = []
    let n = nums.length
    for(let i=0;i<n;i++){
        let product = 1
        for(let j=0;j<n;j++){
            if(i !== j){
                product *= nums[j]
            }
        }
        result.push(product)
    }
    return result
}

// Suffix and prefix Multiplicaiton Method : 

function productExceptSelf(nums){
    let n = nums.length
   let prefix = []
   let product = 1
   for(let i=0;i<n;i++){
    prefix.push(product)
    product *= nums[i]
   }
   let suffix = []
   product = 1
   for(let i=n-1;i>=0;i--){
    suffix[i] = product
    product *= nums[i]
   }
   let result = []
   for(let i=0;i<n;i++){
    result[i] = prefix[i] * suffix[i]
   }
   return result
}


//Optimized Methods

function productExceptSelf(nums){
    let n = nums.length
   let result = []
   let product = 1
   for(let i=0;i<n;i++){
    result.push(product)
    product *= nums[i]
   }
   product = 1
   for(let i=n-1;i>=0;i--){
    result[i] *= product
    product *= nums[i]
   }
   return result
}