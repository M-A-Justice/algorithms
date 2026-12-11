/* * Balanced Binary Tree * *
 * Given a binary tree, determine if it is height-balanced.
 *
 * Example 1:
 *   Input: root = [3,9,20,null,null,15,7]
 *   Output: true
 *
 * Example 2:
 *   Input: root = [1,2,2,3,3,null,null,4,4]
 *   Output: false
 *
 * Example 3:
 *   Input: root = []
 *   Output: true
 *
 * Constraints:
 *   The number of nodes in the tree is in the range [0, 5000].
 *   -104 <= Node.val <= 104
 *
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
*/

var isBalanced = function(root) {
    // height balanced = essentially if one side is equal to or greater than the other sides depth by 1 

    // recursive function
    const checkHeight = (node) => {
        // if no node, we're at leaf or root with no children
        if (node === null) {
            return 0;
        }

        // left height check
        const leftHeight = checkHeight(node.left);
        // left height exit 
        if (leftHeight === -1) {
            return -1
        }

        // right height check
        const rightHeight = checkHeight(node.right);
        // right height exit
        if (rightHeight === -1) {
            return -1
        }
        // if tree heights are greater than 1 difference exit
        if (Math.abs(leftHeight - rightHeight) > 1) {
            return -1
        }

        // return largest side and increment
        return Math.max(leftHeight, rightHeight) + 1;
    }

    // begin recursion with root, if checkHeight isn't -1 the tree is balanced
    return checkHeight(root) !== -1;
};