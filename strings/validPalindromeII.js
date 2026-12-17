function isPalindrome(s,left,right){
    while(left < right){
        if(s[left] !== s[right]){
            return false
        }
        left++
        right--
    }
    return true
}
var validPalindrome = function(s) {
    let n = s.length
    let left = 0
    let right = n-1
    let count = 0
    while(left < right){
        if(s[left] !== s[right]){
            let skipLeft = isPalindrome(s,left+1,right)
            let skipRight = isPalindrome(s,left,right-1)
            return skipLeft || skipRight
        }
        left++
        right--
    }
    return true
};