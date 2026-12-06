public class Solution {
    String num = "";
    String sign = "";

    int reverseNumber(int n) {
        // Write your code here
        if (n == 0) {
            System.out.println(num);
     
            return Integer.parseInt(sign + num);
        }
            
        if (n < 0) {
            sign += "-";
            n = n * (-1);
        }
        int digit = n % 10;
        
        num += digit;
        
        n = n / 10;
        
        reverseNumber(n);
        return Integer.parseInt(sign +num);
    }
}
