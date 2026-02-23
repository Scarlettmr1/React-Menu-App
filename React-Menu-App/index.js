import React from "react"

const MenuItem = ({ itemId, itemPrice, itemName, itemDescription }) => {
  return (
    <div id={`menu-item-${itemId}`}>
      <p>${itemPrice}</p>
      <h3>{itemName}</h3>
      <p>{itemDescription}</p>
      <button type="button">Add to Cart</button>
    </div>
  )
}

export default MenuItem
