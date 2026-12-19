function expandFromCentre(s,left,right){
    let count = 0
    while(left >=0 && right<s.length && s[left] === s[right]){
        count++
        left--
        right++
    }
    return count
}
var countSubstrings = function(s) {
    let n = s.length
    let count=0
    for(let i=0;i<n;i++){
        count += expandFromCentre(s,i,i)
        count += expandFromCentre(s,i,i+1)
    }
    return count
};

