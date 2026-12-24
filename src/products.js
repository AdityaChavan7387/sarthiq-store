const list = [
  ['men-jacket-denim', 'Denim Jacket', 3499],
  ['men-jacket-bomber', 'Bomber Jacket', 2799],
  ['men-top-flannel', 'Flannel Shirt', 1799],
  ['men-top-tees', 'Everyday Tee', 699],
  ['men-pants-cargo', 'Cargo Pants', 2199],
  ['men-pants-jeans', 'Black Jeans', 1999],
  ['men-shoes-chukka', 'Denim Chukka Boots', 3299],
  ['men-shoes-derby', 'Tan Derby Shoes', 3799],
  ['women-jacket-red', 'Red Blazer', 3299],
  ['women-jacket-white', 'Oversized Blazer', 3499],
  ['women-top-knit', 'Cable Knit Sweater', 1899],
  ['women-pants-floral', 'Floral Trousers', 1499],
  ['women-pants-chambray', 'Chambray Trousers', 1599],
  ['women-pants-cargo', 'Cargo Joggers', 1699],
  ['women-ethnic-kurta', 'Festive Kurta Set', 4499],
  ['women-shoes-sneakers', 'Colour Block Sneakers', 2999],
]

const sizes = {
  pants: ['28', '30', '32', '34', '36'],
  shoes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
}

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

export default list.map(([id, name, price]) => {
  const [gender, type] = id.split('-')
  return { id, gender, type, name, price, sizes: sizes[type] ?? ['S', 'M', 'L', 'XL'], image: `/products/${id}.jpg` }
})
