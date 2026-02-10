class Solution:
    def missingNum(self, arr):
        arr = [1,2,3,4,5,6,9]
        # code here
        freq = {}
        n  = len(arr)
        for i in range(0,n+1):
            freq[i] = 0
        for num in arr:
            freq[num] = 1
        for k,v in freq.items:
            if v == 0:
                return k