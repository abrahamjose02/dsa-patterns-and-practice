function encode(s){
    let count = 1
    let result = ""
    for(let i=0;i<s.length;i++){
        if(s[i] === s[i+1]){
            count++
        }
        else{
            result += count + s[i]
            count = 1
        }
    }
    return result
}
var countAndSay = function(n) {
    let result = "1"
    for(let i=0;i<n-1;i++){
        result = encode(result)
    }
    return result
};

//Complexity: O(nL) time upper bound, O(L) space. Nested loops do not automatically mean O(n²).