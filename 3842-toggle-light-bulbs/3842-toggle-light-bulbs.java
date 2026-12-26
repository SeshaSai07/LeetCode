class Solution {
    public List<Integer> toggleLightBulbs(List<Integer> bulbs) {
        BitSet mask = new BitSet(101);
        for (int x : bulbs)
            mask.flip(x);

        return mask.stream().boxed().toList();  // the set bits, in order
    }
}