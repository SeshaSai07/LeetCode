import java.util.*;

class Solution {
    public int[] sortItems(int n, int m, int[] group, List<List<Integer>> beforeItems) {
        // 1. Assign unique group IDs to items with group[i] == -1
        int totalGroups = m;
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) {
                group[i] = totalGroups++;
            }
        }

        // 2. Build item graph and group graph
        List<List<Integer>> itemAdj = new ArrayList<>();
        int[] itemIndegree = new int[n];
        for (int i = 0; i < n; i++) {
            itemAdj.add(new ArrayList<>());
        }

        List<List<Integer>> groupAdj = new ArrayList<>();
        int[] groupIndegree = new int[totalGroups];
        for (int g = 0; g < totalGroups; g++) {
            groupAdj.add(new ArrayList<>());
        }

        for (int curr = 0; curr < n; curr++) {
            int currGroup = group[curr];
            for (int prev : beforeItems.get(curr)) {
                // Item dependency: prev -> curr
                itemAdj.get(prev).add(curr);
                itemIndegree[curr]++;

                // Group dependency: group[prev] -> group[curr]
                int prevGroup = group[prev];
                if (prevGroup != currGroup) {
                    groupAdj.get(prevGroup).add(currGroup);
                    groupIndegree[currGroup]++;
                }
            }
        }

        // 3. Topologically sort groups and items
        List<Integer> groupOrder = topoSort(groupAdj, groupIndegree, totalGroups);
        List<Integer> itemOrder = topoSort(itemAdj, itemIndegree, n);

        if (groupOrder.isEmpty() || itemOrder.isEmpty()) {
            return new int[0];
        }

        // 4. Group sorted items into buckets
        Map<Integer, List<Integer>> groupedItems = new HashMap<>();
        for (int item : itemOrder) {
            groupedItems.computeIfAbsent(group[item], k -> new ArrayList<>()).add(item);
        }

        // 5. Assemble final result following topological group order
        int[] result = new int[n];
        int idx = 0;
        for (int g : groupOrder) {
            List<Integer> itemsInGroup = groupedItems.get(g);
            if (itemsInGroup != null) {
                for (int item : itemsInGroup) {
                    result[idx++] = item;
                }
            }
        }

        return result;
    }

    private List<Integer> topoSort(List<List<Integer>> adj, int[] indegree, int count) {
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < count; i++) {
            if (indegree[i] == 0) {
                queue.offer(i);
            }
        }

        List<Integer> order = new ArrayList<>(count);
        while (!queue.isEmpty()) {
            int node = queue.poll();
            order.add(node);
            for (int next : adj.get(node)) {
                if (--indegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        return order.size() == count ? order : Collections.emptyList();
    }
}