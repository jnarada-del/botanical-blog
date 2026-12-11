/**
 * Zero-dependency rehype plugin to wrap all Markdown/HTML <table> elements
 * in a horizontally scrollable container (<div class="table-wrapper">).
 */
export function rehypeTableWrapper() {
  return (tree) => {
    wrapTables(tree);
  };
}

function wrapTables(node) {
  if (!node || !Array.isArray(node.children)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === 'element' && child.tagName === 'table') {
      node.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrapper'] },
        children: [child],
      };
    } else {
      wrapTables(child);
    }
  }
}
