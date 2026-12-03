function MaxChunksToMakeSorted(arr){
    let n = arr.length
    let maxElement = 0
    let chunks = 0
    for(let i=0;i<n;i++){
        maxElement = Math.max(maxElement,arr[i])
        if(maxElement === i){
            chunks++
        }
    }
    return chunks
}