var compress = function(chars) {
    let count = 1
    let index = 0
    for(let i=0;i<chars.length;i++){
        if(chars[i] === chars[i+1]){
            count++
        }
        else{
            chars[index] = chars[i]
            index++
            if(count > 1){
                let digits = String(count)
                for(let j = 0; j < digits.length; j++){
                    chars[index] = digits[j]
                    index++
                }
            }
            count = 1
        }
    }
    return index
};
//Notes : 

// - Pattern: Run-length encoding + read/write pointers.
// - Approach: Count consecutive characters, overwrite the original array with the character and individual count digits.
// - Mistakes: Incorrect variable name, skipped final group, numeric count instead of digit strings, returned count instead of index.
// - Invariant: Writing never overwrites unread characters. O(n) time; O(1) fixed-width auxiliary space.