function MaxChunksToMakeSortedII(arr){
    let n = arr.length
    let chunks = 0
    let prefixMax = new Array(n)
    prefixMax[0] = arr[0]
    for(let i=1;i<n;i++){
        prefixMax[i] = Math.max(prefixMax[i-1],arr[i])
    }
    let suffixMin = new Array(n)
    suffixMin[n-1] = arr[n-1]
    for(let i=n-2;i>=0;i--){
        suffixMin[i] = Math.min(suffixMin[i+1],arr[i])
    }

    for(let i=0;i<n-1;i++){
        if(prefixMax[i] <= suffixMin[i+1]){
            chunks++
        }
    }
    return chunks + 1
}

// Space is O(n)
// We can implement the solution without prefixSum as well : 
function MaxChunksToMakeSortedII(arr){
    let n = arr.length
    let chunks = 0
    let suffixMin = new Array(n)
    suffixMin[n-1] = arr[n-1]
    for(let i=n-2;i>=0;i--){
        suffixMin[i] = Math.min(suffixMin[i+1],arr[i])
    }

    let maxElement = arr[0]

    for(let i=0;i<n-1;i++){
        maxElement = Math.max(maxElement,arr[i])
        if(maxElement <= suffixMin[i+1]){
            chunks++
        }
    }
    return chunks + 1
}