import java.util.*;
import static java.lang.System.*;

public class Main
{
    public static void mergePartial(int[] a, int[] b, int[] merged)
    {
      /* Given: two sorted arrays (a and b) of equal length and a third 
       * array also of equal length named merged. Merge the values from 
       * a and b together into merged selecting each value no more than
       * once and maintaining least to greatest order (until merged is
       * full, this means not all values of a and b may be copied).
       * EXAMPLE: a = [3,4,6,8], b = [1,5,7,9], merged = [0,0,0,0]
       * You should initialize merged with [1,3,4,5].
       */
      
      //Hint, consider using the three given indexes with a while loop
      //and an if-else statement to decide which value goes in merged
      int indexA = 0, indexB = 0, indexMerge = 0;
      while ( indexMerge < merged.length ) {
        if( a[indexA] < b[indexB] ) {
          merged[indexMerge] = a[indexA];
          indexA++;
        }
        else {
          merged[indexMerge] = b[indexB];
          indexB++;
        }
        indexMerge++;
      }
      
    }
    
    public static void mergeFull(int[] a, int[] b, int[] merged)
    {
      /* Given: two sorted arrays (a and b) of equal length and a third 
       * array also of combined length (a.length + b.length) named
       * merged. Merge the values from a and b together into merged 
       * selecting each value no more than once and maintaining least 
       * to greatest order (until every value from a and b have been 
       * copied into merged).
       * EXAMPLE: a = [3,4,6,8], b = [1,5,7,9], merged = [0,0,0,0,0,0,0,0]
       * You should initialize merged with [1,3,4,5,6,7,8,9].
       */
      
      //This is similar to mergeSortP but you need to consider what to 
      //do when one list runs out before the other
      int indexA = 0, indexB = 0, indexMerge = 0;
      while ( indexMerge < merged.length ) {
        if( indexA >= a.length ) //array a has run out of values
        {
          while( indexB < b.length ) //fill merged with remaining b values
          {
            merged[indexMerge] = b[indexB];
            indexB++;
            indexMerge++;
          } 
        }
        else if( indexB >= b.length ) //array b has run out of values
        {
          while( indexA < a.length ) //fill merged with remaining a values
          {
            merged[indexMerge] = a[indexA];
            indexA++;
            indexMerge++;
          }
        }
        //neither a nor b are empty, safe to compaere one value from each
        else if( a[indexA] < b[indexB] ) {
          merged[indexMerge] = a[indexA];
          indexA++;
        }
        else {
          merged[indexMerge] = b[indexB];
          indexB++;
        }
        indexMerge++;
      }
    }
    
    
    public static void selectionSortA(int[] nums)
    {
      //write a selection sort (ascending order)
      for(int j = 0; j < nums.length - 1; j++)
      {
        //STEP I - find the minimum value index
        int minIndex = j;
        for(int i = j + 1; i < nums.length; i++)
        {
          if(nums[i] < nums[minIndex])
            minIndex = i;
        }
        //STEP II - swap the min value as far left as needed
        int temp = nums[j];
        nums[j] = nums[minIndex];
        nums[minIndex] = temp;
        //System.out.println(Arrays.toString(nums));
      }
    }

        
    public static void main(String[] args)
    {
      int len = 8;
      int[] a = new int[len];
      int[] b = new int[len];
      int[] mergedP = new int[len];
      int[] mergedF = new int[2*len];
      for(int i = 0; i < len; i++)
      {
          a[i] = (int)(Math.random() * 100 + 1);
          b[i] = (int)(Math.random() * 100 + 1);
      }
      selectionSortA(a);
      selectionSortA(b);
      out.println("\nArrays BEFORE Merge:");
      out.println("a = " + Arrays.toString(a));
      out.println("b = " + Arrays.toString(b));
      out.println("merged = " + Arrays.toString(mergedP));
      mergePartial(a, b, mergedP);
      out.println("\nArrays AFTER PARTIAL Merge:");
      out.println("a = " + Arrays.toString(a));
      out.println("b = " + Arrays.toString(b));
      out.println("merged = " + Arrays.toString(mergedP));
      
      out.println("\nArrays BEFORE Merge:");
      out.println("a = " + Arrays.toString(a));
      out.println("b = " + Arrays.toString(b));
      out.println("merged = " + Arrays.toString(mergedF));
      mergeFull(a, b, mergedF);
      out.println("\nArrays AFTER FULL Merge:");
      out.println("a = " + Arrays.toString(a));
      out.println("b = " + Arrays.toString(b));
      out.println("merged = " + Arrays.toString(mergedF));
    }
}
