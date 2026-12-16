function FindAllAnagramInAString(s,p){
    let n = s.length
    let size = p.length
    let pFreq = new Array(26).fill(0);
    let windowFreq = new Array(26).fill(0);
    let result = []
    let left = 0
    for(let char of p){
        let index = char.charCodeAt(0) - 'a'.charCodeAt(0)
        pFreq[index]++
    }
    for(let right=0;right<n;right++){
        let index = s[right].charCodeAt(0) - 'a'.charCodeAt(0)
        windowFreq[index]++
        if(right - left + 1 > size){
            let index = s[left].charCodeAt(0) - 'a'.charCodeAt(0)
            windowFreq[index]--
            left++
        }
        let isAnagram = windowFreq.every((value,index)=>{
            return value === pFreq[index]
        })
        if(isAnagram){
            result.push(left)
        }
    }
    return result
}

//Notes:

// - Pattern: Anagram + contiguous substring + known target length → fixed-size sliding window with frequency counting.
// - Approach: Maintain pFreq and windowFreq; increment incoming character frequency and decrement outgoing character frequency when the window exceeds p.length.
// - Mistakes: Confused index with character, used left-- instead of left++, forgot outgoing frequency decrement and ignored the every() return value.
// - Invariant & Complexity: windowFreq must represent exactly s[left...right]; record left only when frequencies match. O(N + M) time, O(1) auxiliary space.